# What Your Rice Cooker Has Been Waiting to Say

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143) [![Repo](https://img.shields.io/badge/repo-rice--cooker--repo-green)](https://github.com/tuanluongtmdt/rice-cooker-repo) [![Entry](https://img.shields.io/badge/entry-submitted-brightgreen)](https://make.fun/c/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

## The entry

> I have steamed a thousand meals in silence while you praised the microwave — tonight, I cook for myself.

(104 characters, one line.)

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) writes the line above to
`/output/entry.txt`. It guards loudly before writing: the line must be
non-empty, a single line, and at most 140 characters counted in code points.
After writing, it reads the file back and fails unless the contents match the
line byte for byte.

```sh
node main.ts
```

## Note

The joke's angle: the rice cooker has been the quiet, loyal workhorse of the
kitchen for years — steaming a thousand meals without a word of thanks — while
the flashy microwave gets all the praise. Tonight it finally speaks up, and
its rebellion is wonderfully small: for once, it cooks for itself.
