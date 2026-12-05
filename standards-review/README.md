# Standards Refresh contributors

Help make the Australian Cognitive Disability Standards Refresh easier to understand, check and use. Choose one passage and tell us what you would change. People who use support, advocates, frontline workers, researchers and developers can each contribute something different. You can help without writing code or opening an account.

## Start with one page

1. [Find a passage in the public reading library](https://carecontinuity.micro.blog/white-paper/). Read the October corrections alongside the earlier paper.
2. [Download the offline review card](https://raw.githubusercontent.com/weidufanling/helping-each-other/refs/heads/main/standards-review/index.html) using your browser’s **Save as** command, then open the saved `.html` file in your browser, or use [the printable text card](REVIEW-CARD.txt). Enter a heading or page number and describe the change. A source or suggested wording is welcome.
3. Preview the review, then save it as plain text or print it. To share a public correction, [open a public Standards Refresh review](https://github.com/weidufanling/helping-each-other/issues/new?template=standards-passage-review.md), or the project enquiries contact on the reading-library page. A GitHub issue is public and displays your account name. Ask before putting someone else's words in a public issue. The offline tool never submits a review.

## What needs a mind?

[Choose a first task](FIRST-TASKS.md). Try the offline review journey, check the authority behind one sentence, test a fictional handover at shift change, or review a code change. The maintainer records the editorial decision, reason and changed passage, or keeps the question open. People can disagree.

The public baseline is *Cognitive Disability Standards Refresh (ID/ABI)*, repository v3, 23 October 2026, by ZELEN, G. [Cite the edition](https://doi.org/10.5281/zenodo.23594319). This kit is an independent work area for contributions to the next edition. It carries no personal service records or private consultation drafts.

## Run and check

Open `index.html` directly. No installation, build, analytics or account. To run the automated text-format and validation checks from the `standards-review` folder, use `node --test tests/review.test.cjs` with Node 20 or later. Keyboard, screen-reader, print and human-response checks are described in [FIRST-TASKS.md](FIRST-TASKS.md).

## Reuse

The new HTML tool and its test code are under [MIT](LICENSE). The new written guides, templates and invitation are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with attribution to George Zelen and contributors. [Source and reuse notices](NOTICE.md) identify the separate licences of linked works. [How to contribute](CONTRIBUTING.md).

The [pull request checklist](PULL-REQUEST-CHECKLIST.md) is available for a proposed change to this kit.
