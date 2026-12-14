---
layout: post
title: "Title of your post"
description: "One sentence that appears under the title on the Blog page."
math: true
---

Drafts in `_drafts/` are not published. To publish this post, move it to
`_posts/` and put the date in its file name, for example
`_posts/2027-01-15-title-of-your-post.md`.

Write in Markdown. With `math: true` in the header above, maths is typeset:
write it between double dollar signs, both inline, as in $$e(g^a, g^b) = e(g,g)^{ab}$$,
and on its own line:

$$
\Pr\big[\mathsf{Exp}^{\mathrm{ind\text{-}cpa}}_{\mathcal{A}}(\lambda) = 1\big] \le \tfrac{1}{2} + \mathrm{negl}(\lambda)
$$

Code blocks:

```python
def lagrange_coeff(i, S, q):
    num, den = 1, 1
    for j in S:
        if j != i:
            num, den = num * j % q, den * (j - i) % q
    return num * pow(den, -1, q) % q
```
