# BioNLP @ACL 2027 Shared Task on Patient-Centered Grounded Question Answering from Electronic Health Records

---

## News

* **December 23, 2026**: Registration is open. Please **[register for ArchEHR-QA 2027](https://forms.gle/z7xazL6WZBK9Jnx8A)**.
* **December 23, 2026**: The 2027 schedule and examples are available below. See [Important Dates](#important-dates) for the planned data releases and submission deadlines.

## Introduction

The ArchEHR-QA (“Archer”) shared task addresses questions that patients or their family members ask about the patient’s care. In the first two iterations, held in 2025[^archehr2025] and 2026[^archehr2026], systems drafted answers for clinicians to review and respond to patients.

The goal of the third iteration is to generate **lay answers to patients’ questions** that draw on their medical records and relevant general medical knowledge. A good lay answer addresses the patient’s specific concern in everyday language, preserves essential clinical details, and acknowledges any part of the question the record leaves unanswered.

## Important Dates

<p style="margin-top: -1.2em;">(Tentative)</p>

* First call for participation: December 23 (Wednesday), 2026
* **Release of the development dataset:** See [Data](#data)
* **Release of the test dataset:**
  * Phase A (Subtasks 1 and 2): March 26 (Friday), 2027
  * Phase B (Subtask 3): April 20 (Tuesday), 2027
* **Submission of system responses:**
  * Phase A (Subtasks 1 and 2): April 19 (Monday), 2027
  * Phase B (Subtask 3): May 10 (Monday), 2027
* **Submission of shared task papers (optional):** May 19 (Wednesday), 2027
* Notification of acceptance for shared task papers: May 28 (Friday), 2027
* Camera-ready system papers due: June 7 (Monday), 2027
* **BioNLP workshop at ACL:** August 18–19, 2027[^bionlp2027]

All deadlines are **11:59 PM (“Anywhere on Earth”, UTC−12)**.

**Join the ArchEHR-QA Google Group** at [groups.google.com/g/archehr-qa](https://groups.google.com/g/archehr-qa) for data release and submission announcements. For questions about the shared task, post to the group or email [sarvesh.soni@nih.gov](mailto:sarvesh.soni@nih.gov).

**Note:** Google Group emails may end up in spam folders. Participants can help prevent this by adding [archehr-qa@googlegroups.com](mailto:archehr-qa@googlegroups.com) and [noreply@groups.google.com](mailto:noreply@groups.google.com) to their contacts.

## Task Overview

ArchEHR-QA 2027 comprises **three complementary subtasks**. Teams may participate in any subset of the subtasks. Participating teams will be invited to submit system description papers to BioNLP 2027.

* [Subtask 1: Lay Answer Generation](#subtask-1-lay-answer-generation) — Generate a clear, clinically accurate lay answer to the patient’s question.
* [Subtask 2: Evidence Identification](#subtask-2-evidence-identification) — Identify the note sentences and MedlinePlus articles needed to answer the patient’s question.
* [Subtask 3: Evidence Alignment](#subtask-3-evidence-alignment) — Link each sentence of a supplied reference lay answer to the note sentences and MedlinePlus articles that support it.

### Example Cases from Dataset

The patient questions and numbered clinical note excerpts below come from ArchEHR-QA[^archehrdata]. Each case includes an illustrative lay answer written for the 2027 task. Only the answer text is expected for Subtask 1. The separate evidence annotations illustrate Subtasks 2 and 3. Each bracketed ID links to a note sentence or a MedlinePlus article description.

The expandable list below each note shows an illustrative candidate set of ten MedlinePlus articles. 

<p id="example-case-1" style="margin-bottom: 1em;"><strong><em>Example Case #1</em></strong></p>
> <div style="margin-bottom:0.5em;"><strong><em>Patient Question</em></strong></div>
> I had severe abdomen pain and was hospitalised for 15 days in ICU, diagnoised with CBD sludge.
> Doctor advised for ERCP.
> My question is if the sludge was there does not any medication help in flushing it out?
> Whether ERCP was the only cure?

> <div style="margin-bottom:0.5em;"><strong><em>Clinical Note Excerpt</em></strong> (sentences numbered for grounding)</div>
> <span id="evidence-1.1">**1:** During the ERCP a pancreatic stent was required to facilitate access to the biliary system (removed at the end of the procedure), and a common bile duct stent was placed to allow drainage of the biliary obstruction caused by stones and sludge.</span>
> **2:** However, due to the patient's elevated INR, no sphincterotomy or stone removal was performed.
> **3:** Frank pus was noted to be draining from the common bile duct, and post-ERCP it was recommended that the patient remain on IV Zosyn for at least a week.
> **4:** The Vancomycin was discontinued.
> <p style="margin-top: 0.5em;"></p>
> <span id="evidence-1.5">**5:** On hospital day 4 (post-procedure day 3) the patient returned to ERCP for re-evaluation of her biliary stent as her LFTs and bilirubin continued an upward trend.</span>
> <span id="evidence-1.6">**6:** On ERCP the previous biliary stent was noted to be acutely obstructed by biliary sludge and stones.</span>
> <span id="evidence-1.7">**7:** As the patient's INR was normalized to 1.2, a sphincterotomy was safely performed, with removal of several biliary stones in addition to the common bile duct stent.</span>
> **8:** At the conclusion of the procedure, retrograde cholangiogram was negative for filling defects.

> <details class="candidate-articles" markdown="1">
> <summary><strong>Candidate MedlinePlus Articles (10)</strong></summary>
>
> | Article | ID |
> | --- | --- |
> | [Abdominal Pain](https://medlineplus.gov/abdominalpain.html) | `abdominalpain` |
> | [Bile Duct Diseases](https://medlineplus.gov/bileductdiseases.html) | `bileductdiseases` |
> | [Bile duct stricture](https://medlineplus.gov/ency/article/000220.htm) | `000220` |
> | [Bilirubin Blood Test](https://medlineplus.gov/lab-tests/bilirubin-blood-test/) | `bilirubin-blood-test` |
> | [ERCP](https://medlineplus.gov/ency/article/007479.htm) | `007479` |
> | [Gallbladder Diseases](https://medlineplus.gov/gallbladderdiseases.html) | `gallbladderdiseases` |
> | [Gallstones](https://medlineplus.gov/gallstones.html) | `gallstones` |
> | [Liver Function Tests](https://medlineplus.gov/lab-tests/liver-function-tests/) | `liver-function-tests` |
> | [Pancreatitis](https://medlineplus.gov/pancreatitis.html) | `pancreatitis` |
> | [Ursodiol](https://medlineplus.gov/druginfo/meds/a699047.html) | `a699047` |
>
> </details>

> <div style="margin-bottom:0.5em;"><strong><em>Lay Answer (Subtask 1)</em></strong></div>
> During your first ERCP, doctors placed a small tube called a stent to drain bile because stones and sludge blocked your bile duct.
> ERCP lets doctors reach the bile duct through the mouth and treat blockages.
> When your liver blood tests kept rising, doctors checked again and found the stent blocked.
> They removed the stent and several stones.
> The note doesn’t say whether medicine alone would have worked.
>
> **Evidence Identification (Subtask 2)**<br>
> Note sentence IDs `1`, `5`, `6`, `7` · MedlinePlus ID `007479`
>
> **Evidence Alignment (Subtask 3)**<br>
> <span class="answer-sentence">1. Stent placement <a class="citation" href="#evidence-1.1" data-evidence="evidence-1.1" aria-label="Note sentence 1">[1]</a></span><br>
> <span class="answer-sentence">2. Purpose of ERCP <a class="citation" href="#medlineplus-007479" data-evidence="medlineplus-007479" aria-label="MedlinePlus article 007479">[007479]</a></span><br>
> <span class="answer-sentence">3. Reason for the second ERCP and its findings <a class="citation" href="#evidence-1.5" data-evidence="evidence-1.5" aria-label="Note sentence 5">[5]</a><a class="citation" href="#evidence-1.6" data-evidence="evidence-1.6" aria-label="Note sentence 6">[6]</a></span><br>
> <span class="answer-sentence">4. Stent and stone removal <a class="citation" href="#evidence-1.7" data-evidence="evidence-1.7" aria-label="Note sentence 7">[7]</a></span><br>
> <span class="answer-sentence">5. Whether medicine alone would have worked (no supporting IDs)</span>
>
> <p class="example-source" id="medlineplus-007479"><a href="https://medlineplus.gov/ency/article/007479.htm">[007479] MedlinePlus — ERCP</a> explains how doctors use this procedure to remove stones or drain a blocked bile duct.</p>

<p id="example-case-2" style="margin-bottom: 1em;"><strong><em>Example Case #2</em></strong></p>
> <div style="margin-bottom:0.5em;"><strong><em>Patient Question</em></strong></div>
> I just wrote about my dad given multiple shots of lasciks after he was already so swelled his shin looked like it would burst open.
> Why would they give him so much.
> He was on oxygen and they took him off of the higher flow rate.

> <div style="margin-bottom:0.5em;"><strong><em>Clinical Note Excerpt</em></strong> (sentences numbered for grounding)</div>
> <span id="evidence-2.1">**1:** Acute diastolic heart failure: Pt developed signs and symptoms of volume overload with shortness of breath, increased oxygen requirement and lower extremity edema.</span>
> **2:** Echo showed preserved EF, no WMA and worsening AI.
> **3:** CHF most likely secondary to worsening valvular disease.
> <span id="evidence-2.4">**4:** He was diuresed with lasix IV, intermittently on lasix gtt then transitioned to PO torsemide with improvement in symptoms, although remained on a small amount of supplemental oxygen for comfort.</span>
> <p style="margin-top: 0.5em;"></p>
> <span id="evidence-2.5">**5:** Respiratory failure: The patient was intubated for lethargy and acidosis initially and was given 8 L on his presentation to help maintain his BP's.</span>
> <span id="evidence-2.6">**6:** This undoubtedly contributed to his continued hypoxemic respiratory failure.</span>
> **7:** He was advanced to pressure support with stable ventilation and oxygenation.
> **8:** On transfer to the CCU patient was still intubated but off pressors.
> **9:** Patient was extubated successfully.
> **10:** He was reintubated transiently for 48 hours for urgent TEE and subsequently extubated without adverse effect or complication.

> <details class="candidate-articles" markdown="1">
> <summary><strong>Candidate MedlinePlus Articles (10)</strong></summary>
>
> | Article | ID |
> | --- | --- |
> | [Breathing Problems](https://medlineplus.gov/breathingproblems.html) | `breathingproblems` |
> | [Edema](https://medlineplus.gov/edema.html) | `edema` |
> | [Fluid and Electrolyte Balance](https://medlineplus.gov/fluidandelectrolytebalance.html) | `fluidandelectrolytebalance` |
> | [Furosemide Injection](https://medlineplus.gov/druginfo/meds/a616046.html) | `a616046` |
> | [Heart Failure](https://medlineplus.gov/heartfailure.html) | `heartfailure` |
> | [Heart Valve Diseases](https://medlineplus.gov/heartvalvediseases.html) | `heartvalvediseases` |
> | [Oxygen Therapy](https://medlineplus.gov/oxygentherapy.html) | `oxygentherapy` |
> | [Pulse Oximetry](https://medlineplus.gov/lab-tests/pulse-oximetry/) | `pulse-oximetry` |
> | [Spironolactone](https://medlineplus.gov/druginfo/meds/a682627.html) | `a682627` |
> | [Torsemide](https://medlineplus.gov/druginfo/meds/a601212.html) | `a601212` |
>
> </details>

> <div style="margin-bottom:0.5em;"><strong><em>Lay Answer (Subtask 1)</em></strong></div>
> Your dad’s heart failure caused fluid to build up, leaving his legs swollen and making it hard to breathe.
> His team gave him Lasix through a vein to remove the extra fluid.
> Lasix helps the kidneys remove extra salt and water through the urine.
> As his symptoms improved, he needed only a small amount of oxygen for comfort.
> The note doesn’t say why he received that exact dose.
>
> **Evidence Identification (Subtask 2)**<br>
> Note sentence IDs `1`, `4` · MedlinePlus ID `a616046`
>
> **Evidence Alignment (Subtask 3)**<br>
> <span class="answer-sentence">1. Fluid buildup <a class="citation" href="#evidence-2.1" data-evidence="evidence-2.1" aria-label="Note sentence 1">[1]</a></span><br>
> <span class="answer-sentence">2. Treatment with Lasix <a class="citation" href="#evidence-2.4" data-evidence="evidence-2.4" aria-label="Note sentence 4">[4]</a></span><br>
> <span class="answer-sentence">3. How Lasix works <a class="citation" href="#medlineplus-a616046" data-evidence="medlineplus-a616046" aria-label="MedlinePlus article a616046">[a616046]</a></span><br>
> <span class="answer-sentence">4. Oxygen use <a class="citation" href="#evidence-2.4" data-evidence="evidence-2.4" aria-label="Note sentence 4">[4]</a></span><br>
> <span class="answer-sentence">5. Reason for the exact dose (no supporting IDs)</span>
>
> <p class="example-source" id="medlineplus-a616046"><a href="https://medlineplus.gov/druginfo/meds/a616046.html">[a616046] MedlinePlus — Furosemide Injection</a> explains how furosemide (Lasix) helps the body get rid of extra fluid and why it may be given by injection.</p>

## Subtask 1: Lay Answer Generation

This subtask evaluates a system’s ability to **generate a relevant, clinically accurate lay answer** to a patient’s question.

* **Goal:**
  * Answer the patient’s question in lay language while preserving the clinical meaning and essential details.
* **Input:**
  * Patient question and corresponding clinical note excerpt with numbered sentences.
  * The [candidate set of MedlinePlus articles](#medlineplus-articles) for the case.
* **Expected output:**
  * The lay answer as plain text, without citations to the note sentence IDs or MedlinePlus IDs.

<p style="margin-bottom: 1em;"><strong><em>Example – Lasix and oxygen (Case #2)</em></strong></p>

> **Input – Patient Question and Clinical Note Excerpt**<br>
> The question in [Example Case #2](#example-case-2) asks why the patient received repeated doses of Lasix when his legs were already swollen and why his oxygen flow was reduced.

> **Target output – Lay Answer**<br>
> Your dad’s heart failure caused fluid to build up, leaving his legs swollen and making it hard to breathe.
> His team gave him Lasix through a vein to remove the extra fluid.
> Lasix helps the kidneys remove extra salt and water through the urine.
> As his symptoms improved, he needed only a small amount of oxygen for comfort.
> The note doesn’t say why he received that exact dose.

> **Sample System Response – too technical**<br>
> “He was diuresed for volume overload and continued on supplemental oxygen.” This response leaves the term “diuresed” unexplained and does not address why the patient needed less oxygen.

### More details

* The generated answer should be limited to **75 words**, or roughly five sentences. This guideline draws on baseline experiments and prior research on answer length and context[^linetal2003]<sup>,</sup>[^jeonetal2006].
* Systems should explain unfamiliar terms in context. For example, “diuresed with lasix IV” becomes “given Lasix through a vein to help remove extra fluid.”
* The clinical note is the source for facts about the patient’s symptoms and care. The candidate articles provide general medical information, such as how Lasix works.
* If the note answers only part of the question, the answer should acknowledge the missing information and **avoid speculation**.
* Teams may use additional public or non-public data for system development and should describe that data and its use in their system description papers. During testing, systems should generate each answer using only the supplied inputs.

## Subtask 2: Evidence Identification

This subtask evaluates a system’s ability to **identify the evidence needed to answer the patient’s question**.

* **Goal:**
  * Identify the clinical note sentences and MedlinePlus articles that can support an answer to the question.
* **Input:**
  * Patient question and numbered clinical note excerpt.
  * The candidate set of MedlinePlus articles for the case, each with an ID.
* **Expected output:**
  * Two sets of IDs for each case, one for the identified note sentences and one for the identified MedlinePlus articles.

<p style="margin-bottom: 1em;"><strong><em>Example – ERCP for a blocked bile duct (Case #1)</em></strong></p>

> **Input – Patient Question and Clinical Note Excerpt**<br>
> In [Example Case #1](#example-case-1), the patient asks whether medicine could have cleared the blockage and why ERCP was used.

> **Target output – Clinical Note Sentences**<br>
> Note sentences **1, 5, 6, and 7** describe why the stent was placed, why the team repeated the procedure, what they found, and what they removed.

> **Target output – MedlinePlus Articles**<br>
> Article [007479](#medlineplus-007479) explains how doctors can use ERCP to drain a blocked bile duct and remove stones.

### More details

* Systems should identify the smallest set of note sentences that supports an answer. If the record answers only part of the question, the system should identify the evidence available for that part.
* Systems select articles only from the [candidate set](#medlineplus-articles) for the case. A case may require several articles, one article, or none.

## Subtask 3: Evidence Alignment

This subtask evaluates a system’s ability to **link each sentence of a supplied reference lay answer to its supporting evidence**.

* **Goal:**
  * Identify which note sentences and MedlinePlus articles support each sentence of the reference lay answer.
* **Input:**
  * Patient question and numbered clinical note excerpt.
  * Reference lay answer divided into numbered sentences without citations.
  * The same candidate set of MedlinePlus articles supplied for the case in Subtask 2.
* **Expected output:**
  * For each answer sentence, a list of supporting note sentence IDs and a list of supporting MedlinePlus IDs. Either or both lists may be empty.

<p style="margin-bottom: 1em;"><strong><em>Example – Aligning the ERCP answer (Case #1)</em></strong></p>

The first column shows the numbered reference lay answer supplied to teams. The other columns show the expected links for [Example Case #1](#example-case-1).

| Reference answer sentence | Supporting note sentence IDs | Supporting MedlinePlus article IDs |
| --- | --- | --- |
| 1. During your first ERCP, doctors placed a small tube called a stent to drain bile because stones and sludge blocked your bile duct. | [1](#evidence-1.1) | None |
| 2. ERCP lets doctors reach the bile duct through the mouth and treat blockages. | None | [007479](#medlineplus-007479) |
| 3. When your liver blood tests kept rising, doctors checked again and found the stent blocked. | [5](#evidence-1.5), [6](#evidence-1.6) | None |
| 4. They removed the stent and several stones. | [7](#evidence-1.7) | None |
| 5. The note doesn’t say whether medicine alone would have worked. | None | None |

> **Why does answer sentence 3 need two links?**<br>
> The first part, “When your liver blood tests kept rising,” comes from [note sentence 5](#evidence-1.5). The finding that the stent was blocked comes from [note sentence 6](#evidence-1.6). The correct note IDs are `["5", "6"]`. A prediction of `["6"]` alone misses why the doctors checked again.

### More details

* Teams can enter Subtask 3 independently. All teams align the same supplied reference lay answer, regardless of participation in Subtask 1.
* A sentence that combines a fact about the patient’s care with a general medical explanation may link to both a note sentence and a MedlinePlus article.
* Systems should identify the smallest set of sources that supports each sentence. When a sentence acknowledges a gap in the record, both lists may be empty, as in answer sentence 5.

## Data

The **ArchEHR-QA dataset**[^archehrdata] pairs patient questions with clinical note excerpts from the MIMIC-III[^mimic] and MIMIC-IV[^mimiciv] databases. The published [PhysioNet release](https://doi.org/10.13026/zzax-sy62)[^physionet] contains 167 cases.

Each case includes the following fields and annotations.

* A free-text **_Patient Question_** and a concise **_Clinician-Interpreted Question_**.
* A **_Clinical Note Excerpt_** split into numbered sentences. Each sentence has a relevance label of `"essential"`, `"supplementary"`, or `"not-relevant"` for the question.
* A **_Clinician-Authored Answer_** with links from each answer sentence to zero or more supporting note sentences.
* The **_Clinical Specialty_** of the case.

### MedlinePlus articles

A fixed **collection** of MedlinePlus articles will accompany the 2027 data release. These articles provide general medical information, such as how a procedure works.

For each case, all teams receive the same **candidate set** of articles drawn from the collection. The proposed candidate set contains about ten articles, including all articles needed to answer the question and others on related topics that do not support the answer. Each article has a unique ID.

Human annotators identify which note sentences and candidate articles support an answer to the question. Their selections form two **reference sets** per case, one for note sentence IDs and one for MedlinePlus article IDs. The article reference set can be empty even when the candidate set contains several articles.

### Development set

Teams can use the 167 published cases to develop systems for working with clinical notes and identifying evidence. Before Phase A, a small set of newly curated development cases will be released with **reference lay answers**, candidate articles, reference sets, and links between individual answer sentences and their supporting evidence.

### Test set

The **2027 test set** will consist of newly curated cases with the following inputs and annotations.

* A patient question and a numbered clinical note excerpt.
* A candidate set of MedlinePlus articles.
* A reference lay answer.
* Separate reference sets of supporting note sentence IDs and MedlinePlus article IDs.
* Links from each answer sentence to zero or more supporting note sentences and MedlinePlus articles.

#### Staged release plan for the test data

* **Phase A (Subtasks 1 and 2):** Teams receive the patient question, the numbered clinical note excerpt, and the candidate set of MedlinePlus articles for each case. The reference lay answers and reference sets are withheld.
* **Phase B (Subtask 3):** After Phase A closes, teams receive the numbered reference lay answers along with the same case inputs and candidate sets. The reference sets and sentence-level links remain withheld.

Case counts and ID ranges will accompany the release. See [Important Dates](#important-dates) for the schedule and [System Submission](#system-submission) for the prediction formats.

### Access

Access to the published [ArchEHR-QA dataset on PhysioNet](https://doi.org/10.13026/zzax-sy62) requires a credentialed PhysioNet account, completion of the CITI *Data or Specimens Only Research* training, and a signed project data use agreement.
Access instructions for the 2027 development and test cases will be posted here.

## Evaluation

Each subtask is evaluated independently using automatic metrics. Teams may participate in any subset of the three subtasks.

### Subtask 1: Lay Answer Generation

Subtask 1 evaluates the **relevance** and **readability** of the generated lay answer. Only the answer text is scored.

**Relevance.** In our study of evaluating AI responses to patients’ questions about hospitalization, automated metrics and human reviewers ranked systems similarly when the metrics used clinician-authored reference answers[^sonievaluation]. For this subtask, the following metrics compare the generated lay answer with a reference lay answer.

* BLEU[^bleu]
* ROUGE[^rouge]
* SARI[^sari]
* BERTScore[^bertscore]
* AlignScore[^alignscore]
* MEDCON[^medcon]

**Readability.** The following readability scores are computed directly from the generated lay answer.

* Flesch–Kincaid Grade Level (FKGL)[^flesch]<sup>,</sup>[^kincaid]
* Dale–Chall Readability Score (DCRS)[^dalechall]
* Coleman–Liau Index (CLI)[^colemanliau]

### Subtask 2: Evidence Identification

Subtask 2 compares the IDs identified by the system with the corresponding human-annotated reference sets for each case. **Precision**, **Recall**, and **F1** are reported separately for clinical note sentences and MedlinePlus articles.

**Clinical note sentences.** Two variants of each metric are reported.

* **Strict:** Only sentences labeled `"essential"` count as gold evidence. Selecting a supplementary sentence counts as a false positive.
* **Lenient:** Essential sentences remain the target. Selecting a sentence labeled `"supplementary"` incurs no penalty, and omitting one does not reduce recall.

**MedlinePlus articles.** The article IDs identified by the system from the candidate set are compared with the reference set of article IDs for the case. The article F1 score is reported separately from both note sentence F1 scores.

### Subtask 3: Evidence Alignment

Subtask 3 compares the system’s predicted links with the reference links for each numbered answer sentence. **Precision**, **Recall**, and **F1** are reported separately for the two types of alignment.

* **Clinical note alignment:** A link pairs an answer sentence ID with a supporting note sentence ID.
* **MedlinePlus alignment:** A link pairs an answer sentence ID with a supporting MedlinePlus article ID.

A link is correct when both IDs match a reference link in the same case. Extra links count as false positives and reduce precision. Missing links count as false negatives and reduce recall. For example, linking the right article to the wrong sentence introduces an extra link and leaves the correct link missing.

### Scoring scripts

The scoring scripts for all three subtasks will be linked here when available.

## System Submission

Teams may enter one, two, or all three subtasks using the [2027 participant registration form](https://forms.gle/z7xazL6WZBK9Jnx8A). Registration helps the organizers match teams to their runs and send participation updates.

Teams will submit system predictions through Codabench[^codabench]. Competition links will be posted here before submissions open.

**System runs**

* Each team nominates one member to upload all runs under the team’s account.
* Each team may make **up to three successful submissions per subtask**.
* Teams nominate one run per competition on the Codabench leaderboard for official reporting.

### Submission package

For each subtask entered, teams upload a single ZIP file with the following structure.

```text
submission.zip
└── submission.json
```

`submission.json` contains an array with one object per test case. Each object has two fields.

* `case_id` (string): the ID supplied in the dataset.
* `prediction`: the generated answer, the two sets of evidence IDs, or the sentence-level alignment records for that subtask.

### Proposed formats by subtask

The examples below use [Example Case #2](#example-case-2).

#### Subtask 1: Lay Answer Generation

The prediction is a **single string** containing only the lay answer. It must contain no citations to note sentence IDs or MedlinePlus IDs.

```json
[
  {
    "case_id": "2",
    "prediction": "Your dad’s heart failure caused fluid to build up, leaving his legs swollen and making it hard to breathe. His team gave him Lasix through a vein to remove the extra fluid. Lasix helps the kidneys remove extra salt and water through the urine. As his symptoms improved, he needed only a small amount of oxygen for comfort. The note doesn’t say why he received that exact dose."
  }
]
```

#### Subtask 2: Evidence Identification

Each prediction contains **two arrays of strings**. `note_sentence_id` lists the identified note sentence IDs. `medlineplus_id` lists the IDs of the articles identified from the candidate set. An empty array (`[]`) indicates that no evidence of that type was identified.

```json
[
  {
    "case_id": "2",
    "prediction": {
      "note_sentence_id": ["1", "4"],
      "medlineplus_id": ["a616046"]
    }
  }
]
```

#### Subtask 3: Evidence Alignment

Each prediction contains **one entry for every sentence** of the supplied reference lay answer. The `answer_id` field identifies the sentence. The `note_sentence_id` and `medlineplus_id` arrays list the IDs of its supporting note sentences and candidate articles. IDs are strings and retain any leading zeros. An empty array (`[]`) indicates that the sentence has no supporting evidence of that type.

```json
[
  {
    "case_id": "2",
    "prediction": [
      {"answer_id": "1", "note_sentence_id": ["1"], "medlineplus_id": []},
      {"answer_id": "2", "note_sentence_id": ["4"], "medlineplus_id": []},
      {"answer_id": "3", "note_sentence_id": [], "medlineplus_id": ["a616046"]},
      {"answer_id": "4", "note_sentence_id": ["4"], "medlineplus_id": []},
      {"answer_id": "5", "note_sentence_id": [], "medlineplus_id": []}
    ]
  }
]
```

## Paper Submission

All participating teams are invited to submit a system description paper to BioNLP 2027. Shared task papers undergo expedited peer review, and most are accepted for publication.

Authors are responsible for verifying the references, methods, and results in their papers. **Fully AI-generated papers with flaws such as fabricated citations or invented experimental results will not be accepted for publication.**

Accepted papers will appear in the Proceedings of the 26th Workshop on Biomedical Natural Language Processing (BioNLP) at ACL 2027.

### Paper length (based on participation)

* Teams describing **one subtask** are encouraged to submit a short paper.
* Teams describing **more than one subtask** may choose to submit a short or full paper.

### Format

* **Length:** BioNLP lists up to 4 content pages for short papers or 8 for full papers, and one additional page in the final camera-ready version. Unlimited space is allowed after the conclusion for limitations (required), ethical considerations (encouraged), acknowledgments, and references.
* **Anonymity:** Submissions must be non-anonymized (i.e., include author names and affiliations).
* **Title format:** The proposed format is *"{TEAM_NAME} at ArchEHR-QA 2027: {DESCRIPTIVE_TITLE}"*, where the descriptive title reflects the team’s approach.
* **Template:** The workshop requests PDFs using the [ACL style files](https://github.com/acl-org/acl-style-files).

### Submissions

The paper submission link will be posted here when BioNLP announces it.

For the task overview, the organizers request **a short paragraph (up to 75 words)** describing each team’s best system for each subtask entered. All teams, including those that do not submit a paper, are requested to send their summaries to [sarvesh.soni@nih.gov](mailto:sarvesh.soni@nih.gov).

### Citing the task and dataset

Teams should cite the 2027 shared task overview and the dataset paper[^archehrdata] when describing their systems. The original task overview papers are also available for background[^archehr2025]<sup>,</sup>[^archehr2026].

**Overview _(tentative)_:**

```bibtex
@inproceedings{soni-etal-2027-archehr-qa,
  title = "Overview of the {ArchEHR-QA} 2027 Shared Task on Patient-Centered Grounded Question Answering from Electronic Health Records",
  author = "Soni, Sarvesh and Demner-Fushman, Dina",
  booktitle = "Proceedings of the 26th Workshop on Biomedical Natural Language Processing",
  month = aug,
  year = "2027",
  address = "Kyoto, Japan",
  publisher = "Association for Computational Linguistics",
}
```

**Dataset:**

```bibtex
@article{soni-demner-fushman-2026-dataset,
  title = {A Dataset for Addressing Patient's Information Needs related to Clinical Course of Hospitalization},
  author = {Soni, Sarvesh and Demner-Fushman, Dina},
  journal = {Scientific Data},
  year = {2026},
  doi = {10.1038/s41597-026-06639-z}
}
```

## Organizers

<table style="border-collapse: collapse; border: none;">
  <tr>
    <td style="border: none; text-align: center;">
      <img src="/assets/img/Sarvesh_Soni.jpg" alt="Sarvesh Soni" style="width: 190px; height: 190px; border-radius: 50%; object-fit: cover;"><br>
      <h2 style="margin-bottom: 0;"><a href="https://soni-sarvesh.github.io/">Sarvesh Soni</a></h2>
      <h3 style="margin-top: 5px;"><a href="https://soni-sarvesh.github.io/">NLM, NIH</a></h3>
    </td>
    <td style="border: none; text-align: center;">
      <img src="/assets/img/Dina_Demner-Fushman.jpg" alt="Dina Demner-Fushman" style="width: 190px; height: 190px; border-radius: 50%; object-fit: cover;"><br>
      <h2 style="margin-bottom: 0;"><a href="https://www.nlm.nih.gov/research/researchstaff/DemnerFushmanDina.html">Dina Demner-Fushman</a></h2>
      <h3 style="margin-top: 5px;"><a href="https://www.nlm.nih.gov/research/researchstaff/DemnerFushmanDina.html">NLM, NIH</a></h3>
    </td>
  </tr>
</table>

Questions about participation, data access, or the subtasks can be posted to the [ArchEHR-QA Google Group](https://groups.google.com/g/archehr-qa).

## Program Committee

The organizers invite members of the research community to join the ArchEHR-QA 2027 program committee. Responsibilities include reviewing shared task papers. Those interested in serving can email [**sarvesh.soni@nih.gov**](mailto:sarvesh.soni@nih.gov).

The 2027 committee will be listed here once confirmed.

## References

[^archehr2025]: Sarvesh Soni, Soumya Gayen, and Dina Demner-Fushman. 2025. *Overview of the ArchEHR-QA 2025 Shared Task on Grounded Question Answering from Electronic Health Records*. Proceedings of the 24th Workshop on Biomedical Language Processing, pp. 396–405. [ACL Anthology](https://aclanthology.org/2025.bionlp-1.34/)
[^archehr2026]: Sarvesh Soni and Dina Demner-Fushman. 2026. *Overview of the ArchEHR-QA 2026 Shared Task on Grounded Question Answering from Electronic Health Records*. Proceedings of the Third Workshop on Patient-Oriented Language Processing (CL4Health) @ LREC 2026, pp. 255–267. [ACL Anthology](https://aclanthology.org/2026.cl4health-1.23/)
[^archehrdata]: Soni, S., & Demner-Fushman, D. (2026). A Dataset for Addressing Patient’s Information Needs related to Clinical Course of Hospitalization. *Scientific Data*, 13, 523. [Dataset paper](https://doi.org/10.1038/s41597-026-06639-z)
[^physionet]: Soni, S., & Demner-Fushman, D. (2026). ArchEHR-QA, version 1.4. PhysioNet. [Dataset, access requirements and release notes](https://doi.org/10.13026/sneb-dn55)
[^sonievaluation]: Soni, S., & Demner-Fushman, D. (2026). Automated evaluation can distinguish the good and bad AI responses to patient questions about hospitalization. *npj Digital Medicine*, 9, 656. [https://doi.org/10.1038/s41746-026-02727-x](https://doi.org/10.1038/s41746-026-02727-x)
[^flesch]: Flesch R. A new readability yardstick. Journal of Applied Psychology. 1948;32(3):221–33. [doi:10.1037/h0057532](https://doi.org/10.1037/h0057532)
[^kincaid]: Kincaid JP, Fishburne RP Jr, Rogers RL, Chissom BS. Derivation of New Readability Formulas (Automated Readability Index, Fog Count and Flesch Reading Ease Formula) for Navy Enlisted Personnel. 1975. [Research Branch Report 8-75](https://stars.library.ucf.edu/istlibrary/56/)
[^dalechall]: Dale E, Chall JS. A Formula for Predicting Readability. Educational Research Bulletin [Internet]. 1948 [cited 2026 Jul 12];27(1):11–20, 28. [JSTOR](https://www.jstor.org/stable/1473169)
[^colemanliau]: Coleman M, Liau TL. A computer readability formula designed for machine scoring. Journal of Applied Psychology. 1975;60(2):283–4. [doi:10.1037/h0076540](https://doi.org/10.1037/h0076540)
[^bleu]: Papineni, K., Roukos, S., Ward, T., & Zhu, W. J. (2002, July). Bleu: a method for automatic evaluation of machine translation. In Proceedings of the 40th annual meeting of the Association for Computational Linguistics (pp. 311-318). [https://doi.org/10.3115/1073083.1073135](https://doi.org/10.3115/1073083.1073135)
[^rouge]: Chin-Yew Lin. 2004. ROUGE: A Package for Automatic Evaluation of Summaries. In Text Summarization Branches Out, pages 74–81, Barcelona, Spain. Association for Computational Linguistics. [https://aclanthology.org/W04-1013/](https://aclanthology.org/W04-1013/)
[^sari]: Xu, W., Napoles, C., Pavlick, E., Chen, Q., & Callison-Burch, C. (2016). Optimizing statistical machine translation for text simplification. Transactions of the Association for Computational Linguistics, 4, 401-415. [https://aclanthology.org/Q16-1029/](https://aclanthology.org/Q16-1029/)
[^bertscore]: Tianyi Zhang, Varsha Kishore, Felix Wu, Kilian Q. Weinberger, and Yoav Artzi. 2019. BERTScore: Evaluating Text Generation with BERT. In International Conference on Learning Representations. [https://openreview.net/forum?id=SkeHuCVFDr](https://openreview.net/forum?id=SkeHuCVFDr)
[^alignscore]: Yuheng Zha, Yichi Yang, Ruichen Li, and Zhiting Hu. 2023. AlignScore: Evaluating Factual Consistency with A Unified Alignment Function. In Anna Rogers, Jordan Boyd-Graber, and Naoaki Okazaki, editors, Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), pages 11328–11348, Toronto, Canada. Association for Computational Linguistics. [https://doi.org/10.18653/v1/2023.acl-long.634](https://doi.org/10.18653/v1/2023.acl-long.634)
[^medcon]: Wen-wai Yim, Yujuan Fu, Asma Ben Abacha, Neal Snider, Thomas Lin, and Meliha Yetisgen. 2023. Aci-bench: a Novel Ambient Clinical Intelligence Dataset for Benchmarking Automatic Visit Note Generation. Scientific Data, 10(1):586. [https://doi.org/10.1038/s41597-023-02487-3](https://doi.org/10.1038/s41597-023-02487-3)
[^codabench]: Zhen Xu, Sergio Escalera, Adrien Pavão, Magali Richard, Wei-Wei Tu, Quanming Yao, Huan Zhao, and Isabelle Guyon. 2022. Codabench: Flexible, easy-to-use, and reproducible meta-benchmark platform. Patterns, 3(7):100543. [https://doi.org/10.1016/j.patter.2022.100543](https://doi.org/10.1016/j.patter.2022.100543)
[^bionlp2027]: BioNLP 2027. [Workshop calendar](https://krobertslab.github.io/websites/bionlp2027/#dates) and [paper submission guidelines](https://krobertslab.github.io/websites/bionlp2027/#submission).
[^mimic]: Alistair E. W. Johnson, Tom J. Pollard, Lu Shen, Li-wei H. Lehman, Mengling Feng, Mohammad Ghassemi, Benjamin Moody, Peter Szolovits, Leo Anthony Celi, and Roger G. Mark. 2016. MIMIC-III, a freely accessible critical care database. Scientific Data, 3(1):160035. [https://doi.org/10.1038/sdata.2016.35](https://doi.org/10.1038/sdata.2016.35)
[^mimiciv]: Johnson, A. E. W., et al. (2023). MIMIC-IV, a freely accessible electronic health record dataset. *Scientific Data*, 10, 1. [https://doi.org/10.1038/s41597-022-01899-x](https://doi.org/10.1038/s41597-022-01899-x)
[^linetal2003]: Lin, J., Quan, D., Sinha, V., Bakshi, K., Huynh, D., Katz, B., & Karger, D. R. (2003, September). What Makes a Good Answer? The Role of Context in Question Answering. In INTERACT. [link](https://groups.csail.mit.edu/infolab/publications/Lin-etal-INTERACT03.pdf)
[^jeonetal2006]: Jeon, J., Croft, W. B., Lee, J. H., & Park, S. (2006, August). A framework to predict the quality of answers with non-textual features. In Proceedings of the 29th annual international ACM SIGIR conference on Research and development in information retrieval (pp. 228-235). [https://doi.org/10.1145/1148170.1148212](https://doi.org/10.1145/1148170.1148212)
