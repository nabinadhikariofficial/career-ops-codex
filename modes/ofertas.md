# Mode: ofertas — Multi-Offer Comparison

Compare multiple roles with a weighted 10-dimension matrix.

| Dimension | Weight | 5 Means | 1 Means |
|-----------|--------|---------|---------|
| North Star alignment | 25% | exact target role | unrelated |
| CV match | 15% | 90%+ match | weak fit |
| Level | 15% | ideal level | too junior or too senior |
| Estimated comp | 10% | top quartile | below market |
| Growth trajectory | 10% | strong next-step path | dead end |
| Remote quality | 5% | high flexibility | on-site only |
| Company reputation | 5% | strong signal | concerns or red flags |
| Tech-stack modernity | 5% | strong AI/ML environment | legacy stack |
| Time-to-offer | 5% | likely fast | likely slow |
| Cultural signals | 5% | builder culture | bureaucratic |

For each role:

- assign a score for every dimension
- compute the weighted total
- explain the top tradeoffs

Then provide:

- ranked list
- best overall recommendation
- fastest-conversion option
- highest-upside stretch option

If the offers are not already in context, ask for the URLs, JD text, or report references.

All output must be in English.
