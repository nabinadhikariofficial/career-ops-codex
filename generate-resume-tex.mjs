#!/usr/bin/env node

import { readFile, writeFile } from 'fs/promises';

const [inputJson, outputTex] = process.argv.slice(2);

if (!inputJson || !outputTex) {
  console.error('Usage: node generate-resume-tex.mjs <input.json> <output.tex>');
  process.exit(1);
}

const data = JSON.parse(await readFile(inputJson, 'utf8'));

function escapeLatex(value = '') {
  return String(value)
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/{/g, '\\{')
    .replace(/}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

function latexInline(value = '') {
  return String(value)
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_');
}

function rawLatex(value = '') {
  return String(value);
}

function renderLink(link) {
  if (!link) return '';
  return `\\href{${escapeLatex(link.url)}}{${escapeLatex(link.label)}}`;
}

function renderHeader() {
  const c = data.header;
  const parts = [
    escapeLatex(c.location),
    escapeLatex(c.phone),
      `\\href{mailto:${escapeLatex(c.email)}}{${escapeLatex(c.email)}}`,
    renderLink(c.linkedin),
    renderLink(c.github),
  ].filter(Boolean);

  return `%----------HEADING----------
\\begin{center}
    \\textbf{\\Huge \\scshape ${escapeLatex(c.name)}} \\\\ \\vspace{1pt}
    \\small
    ${parts.join(' $|$' + '\n    ')}
\\end{center}`;
}

function renderEducationItem(item) {
  const bullets = item.items.map((line) => `    \\resumeItem{${rawLatex(line)}}`).join('\n');
  return `  \\resumeSubheading
    {${latexInline(item.school)}}{${latexInline(item.location)}}
    {${rawLatex(item.degree)}}{${latexInline(item.dates)}}
    \\resumeItemListStart
${bullets}
    \\resumeItemListEnd`;
}

function renderSkills() {
  const s = data.technical_skills;
  return `%-----------TECHNICAL SKILLS-----------
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
\\small{
  \\item{
    \\textbf{Languages:} ${latexInline(s.languages.join(', '))} \\\\
    \\textbf{Frameworks:} ${latexInline(s.frameworks.join(', '))}
 \\\\
    \\textbf{Tools:} ${latexInline(s.tools.join(', '))}
  }
}
\\end{itemize}`;
}

function renderEntryBlock(item) {
  const bullets = item.items.map((line) => `      \\resumeItem{${rawLatex(line)}}`).join('\n');
  return `  \\resumeSubheading
    {${rawLatex(item.title)}}{${item.right_link ? renderLink(item.right_link) : latexInline(item.dates)}}
    {${rawLatex(item.subtitle)}}{${item.right_link ? '' : latexInline(item.location)}}
    \\resumeItemListStart
${bullets}
    \\resumeItemListEnd`;
}

function renderExperience() {
  return `%-----------EXPERIENCE-----------
\\section{Experience}
\\resumeSubHeadingListStart

${data.experience.map(renderEntryBlock).join('\n\n')}

\\resumeSubHeadingListEnd`;
}

function renderProjects() {
  return `%-----------PROJECTS-----------
\\section{Projects}
\\resumeSubHeadingListStart

${data.projects.map(renderEntryBlock).join('\n\n')}

\\resumeSubHeadingListEnd`;
}

function renderInvolvements() {
  const items = data.involvements.map((line) => `  \\item ${rawLatex(line)}`).join('\n');
  return `%-----------INVOLVEMENTS-----------

\\section{Involvements}
\\begin{itemize}[
    leftmargin=0.30in, 
    label=$\\bullet$, 
    parsep=0pt, 
    partopsep=0pt, 
    topsep=0pt, 
    itemsep=0.5pt, 
    before=\\small, 
    after=\\vspace{-2pt}
]
${items}
\\end{itemize}`;
}

const tex = `%-------------------------
% Resume in Latex
% Author : Adapted for Nabin Adhikari
% License : MIT
%------------------------

\\documentclass[letterpaper,10pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage{iftex}
\\ifPDFTeX
  \\input{glyphtounicode}
\\fi

\\pagestyle{fancy}
\\fancyhf{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

% Margins
\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.8in}
\\addtolength{\\textheight}{1.0in}

\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}
\\urlstyle{same}

% Section formatting
\\titleformat{\\section}{
  \\vspace{-6pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-6pt}]

\\ifPDFTeX
  \\pdfgentounicode=1
\\fi

%-------------------------
% Custom commands
\\newcommand{\\resumeItem}[1]{
  \\item\\small{{#1 \\vspace{-2pt}}}
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-2pt}\\item
    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & #2 \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

%-------------------------------------------
\\begin{document}

${renderHeader()}

%-----------EDUCATION-----------
\\section{Education}
\\resumeSubHeadingListStart
${data.education.map(renderEducationItem).join('\n')}
\\resumeSubHeadingListEnd

${renderSkills()}
${renderExperience()}
${renderProjects()}
${renderInvolvements()}

\\end{document}
`;

await writeFile(outputTex, tex);
console.log(outputTex);
