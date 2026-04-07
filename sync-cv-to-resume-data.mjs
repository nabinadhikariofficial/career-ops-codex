#!/usr/bin/env node

import { readFile, writeFile } from 'fs/promises';

const [cvPath = 'cv.md', outputPath = 'resume-data/default.json'] = process.argv.slice(2);

function splitSections(md) {
  const sections = {};
  const matches = [...md.matchAll(/^## (.+)$/gm)];
  for (let i = 0; i < matches.length; i++) {
    const name = matches[i][1].trim();
    const start = matches[i].index + matches[i][0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : md.length;
    sections[name] = md.slice(start, end).trim();
  }
  return sections;
}

function splitSubsections(section) {
  const matches = [...section.matchAll(/^### (.+)$/gm)];
  return matches.map((match, index) => {
    const start = match.index + match[0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index : section.length;
    return {
      title: match[1].trim(),
      body: section.slice(start, end).trim()
    };
  });
}

function lines(block) {
  return block.split('\n').map((line) => line.trim()).filter(Boolean);
}

function parseHeader(md) {
  const headerBlock = md.split(/^## /m)[0].trim();
  const headerLines = lines(headerBlock);
  const name = headerLines[0].replace(/^# /, '').trim();
  const location = headerLines[1];
  const phone = headerLines[2];
  const email = headerLines[3];
  const linkedin = headerLines.find((line) => line.startsWith('LinkedIn:'))?.replace('LinkedIn:', '').trim() || '';
  const github = headerLines.find((line) => line.startsWith('GitHub:'))?.replace('GitHub:', '').trim() || '';
  return {
    name,
    location,
    phone,
    email,
    linkedin: { label: 'Linkedin', url: linkedin },
    github: { label: 'Github', url: github }
  };
}

function escapeLatexText(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_');
}

function stylizeBullet(text) {
  if (text.startsWith('Relevant Coursework:')) {
    return `\\textbf{Relevant Coursework:} ${escapeLatexText(text.replace('Relevant Coursework:', '').trim())}`;
  }
  if (text.includes('—')) {
    const [lead, rest] = text.split('—', 2);
    return `\\textbf{${escapeLatexText(lead.trim()).replace(/\(GTA\)/g, '(GTA)')}} - ${escapeLatexText(rest.trim())}`;
  }
  return escapeLatexText(text);
}

function parseEducation(section) {
  return splitSubsections(section).map(({ title, body }) => {
    const [school, location] = title.split(' — ').map((part) => part.trim());
    const blockLines = lines(body);
    const degree = blockLines[0].replace(/\*\*/g, '').trim();
    const dates = blockLines[1].replace(/\*\*/g, '').replace(/–/g, '--').trim();
    const gpaLine = blockLines.find((line) => line.startsWith('**Current GPA:**'));
    const bullets = blockLines.filter((line) => line.startsWith('- ')).map((line) => stylizeBullet(line.slice(2).trim()));
    return {
      school,
      location,
      degree: gpaLine
        ? `${escapeLatexText(degree)} \\quad Current GPA: ${escapeLatexText(gpaLine.replace('**Current GPA:**', '').trim())}`
        : escapeLatexText(degree),
      dates,
      items: bullets
    };
  });
}

function parseSkills(section) {
  const parts = splitSubsections(section);
  const out = { languages: [], frameworks: [], tools: [] };
  for (const part of parts) {
    const values = part.body.split('\n').join(' ').split(',').map((v) => v.trim()).filter(Boolean);
    const key = part.title.toLowerCase();
    if (key === 'languages') out.languages = values;
    if (key === 'frameworks') out.frameworks = values;
    if (key === 'tools') out.tools = values;
  }
  return out;
}

function parseExperience(section) {
  return splitSubsections(section).map(({ title, body }) => {
    const [role, company] = title.split(' — ').map((part) => part.trim());
    const blockLines = lines(body);
    return {
      title: escapeLatexText(role),
      subtitle: escapeLatexText(company),
      location: blockLines[0].replace(/\*\*/g, '').trim(),
      dates: blockLines[1].replace(/\*\*/g, '').replace(/–/g, '--').trim(),
      items: blockLines.filter((line) => line.startsWith('- ')).map((line) => escapeLatexText(line.slice(2).trim()))
    };
  });
}

function parseProjects(section) {
  return splitSubsections(section).map(({ title, body }) => {
    const blockLines = lines(body);
    const githubLine = blockLines.find((line) => line.startsWith('**GitHub:**')) || '';
    const techLine = blockLines.find((line) => line.startsWith('**Technologies:**')) || '';
    return {
      title: escapeLatexText(title),
      right_link: {
        label: 'Github',
        url: githubLine.replace('**GitHub:**', '').trim()
      },
      subtitle: escapeLatexText(techLine.replace('**Technologies:**', '').trim()),
      items: blockLines.filter((line) => line.startsWith('- ')).map((line) => escapeLatexText(line.slice(2).trim()))
    };
  });
}

function parseInvolvements(section) {
  return lines(section)
    .filter((line) => line.startsWith('- '))
    .map((line) => escapeLatexText(line.slice(2).trim()));
}

const md = await readFile(cvPath, 'utf8');
const sections = splitSections(md);

const data = {
  header: parseHeader(md),
  education: parseEducation(sections['Education'] || ''),
  technical_skills: parseSkills(sections['Technical Skills'] || ''),
  experience: parseExperience(sections['Experience'] || ''),
  projects: parseProjects(sections['Projects'] || ''),
  involvements: parseInvolvements(sections['Involvements'] || '')
};

await writeFile(outputPath, JSON.stringify(data, null, 2) + '\n');
console.log(outputPath);
