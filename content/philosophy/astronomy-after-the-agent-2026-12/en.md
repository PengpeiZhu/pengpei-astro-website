A memo of conversations between Pengpei Zhu and ChatGPT (“I” refers to Zhu)

GPT5.6 draft · 11 September 2026     GPT6.3 memo · 28 December 2026, revised 30 December

## Introduction

In 2023, using a large language model (LLM) for astronomy often meant asking for a quick explanation or a short piece of Python, then checking the code line by line. A simple mistake in a Monte Carlo routine was enough to cast doubt on the rest of the calculation. In just a few years, the tasks we can delegate to AI have changed considerably. A single agent can now be asked to search an archive, inspect the products, fit and compare models, and generate diagnostic plots in sequence.

In September 2026, the first time I used GPT5.6, I reproduced in a day a research project that had taken me a year during my master’s degree. I was astonished, and that experience prompted my first conversation with GPT5.6 about astronomy in the age of agents. By the time I reproduced the project, I knew the question, the approaches I had tried and roughly what to expect. But how far could an agent get on its own starting from scratch?

How will the organisation of research change as we delegate more of it? Which steps still require an astronomer? Where do we have reasons to retain human participation in the longer term? These questions call for different kinds of evidence. In revising these notes with GPT6.3, we confined our near-term judgements to specific research tasks and left the longer-term questions open. We can revisit them sometime in 2027.

## 1. From executing tasks to conducting an investigation

There are several identifiable steps between “fit this galaxy with pPXF” and “test whether broad emission lines in this sample require an outflow interpretation”. The latter requires specifying alternatives, identifying targets in which a broad component could be detected, estimating false positives and assessing instrumental effects. A successful fit to every spectrum may still leave the incidence of outflows poorly constrained.

For example, pass simulated spectra without a broad component through the same instrumental broadening, sampling and fitting procedure as the observations. Measure the false detection rate. Inject components of varying width and strength to establish how detection probability depends on continuum signal-to-noise and wavelength. We can then ask how much of the difference in detection rates between populations reflects selection. Even a secure broad component leaves outflows, rotation and unresolved kinematic components to distinguish.

### What do we gain from automating research?

**Most importantly, if we as scientists do not start learning about and practising agent-driven research automation now, the companies developing these agents will do it for us. We will lose all say in how research is done. In the worst case, knowledge itself could be privatised.**

The cost of analysing multiple reductions, trying several model families, running injection tests and following up anomalous sources deserves reassessment. Useful measures of the return on automation include which additional tests were done, which explanations they excluded and the total time from acquiring the data to reaching a reliable conclusion.

Suppose the detection rate of broad components differs between two galaxy samples. In the past we might have had time to inspect only the detections. We could now ask an agent to inject the same set of synthetic signals into every spectrum in both samples, including the non-detections. If differences in signal-to-noise and wavelength coverage alone reproduce the observed difference in detection rates, we have less reason to infer a difference in outflow incidence. This extra work changes the conclusion even if every original fit stands.

How could we measure the gain? Two teams could start from the same data, one using its usual procedures and the other with access to an agent. For a fixed budget of researcher time, compare the signals they missed and the instrumental effects they mistook for astrophysical signals in a set of simulations reserved for evaluation. Then hold the required tests fixed and measure person-hours, computing cost and elapsed time separately. Include time spent writing tests, checking false alarms, redoing analyses and arranging independent review. How much of the time saved was actually spent investigating the physics?

### Revisiting overlooked observations in the archives

One advantage I see in agents is their ability to give many more objects individual attention. By the end of a project a failed fit may survive only as a flag in a catalogue. Other data have answered the question in the published paper and their remaining uses are easily forgotten. It now costs less to revisit each object. An agent could retrieve individual exposures, residuals and reasons for exclusion for every rejected source. Does an anomaly recur at a particular detector position, on certain dates or at the same rest-frame wavelength? A detector association suggests checking the calibration first. Similar residuals at the same rest-frame wavelength across instruments warrant a search for a missing spectral line.

### Connecting fields divided by specialisation: the Milky Way and distant galaxies

One major advantage of agents in research will be their capacity to follow many lines of work at once and connect communities separated by specialisation. For example, those of us studying high-redshift galaxies tend to follow the literature on familiar surveys and instruments. We can easily overlook work in the local Universe, particularly in the Milky Way, that bears directly on our questions. In the Milky Way we can measure ages and abundances star by star. At intermediate and high redshift we usually infer related quantities from integrated light. Even “age” can be weighted by stellar number, mass or luminosity. Pooling the published values can introduce artificial differences.

The Milky Way also constrains the physics. We often use enhanced [Mg/Fe] to ask how rapidly massive galaxies formed their stars at early times. Massive stars supply most of the magnesium promptly, while Type Ia supernovae continue to supply iron over longer timescales. Their relative contributions depend on how the gas was enriched. In the Galactic disc, APOGEE found distinct high- and low-[α/Fe] sequences over a common range in [Fe/H] [16]. Once an aperture mixes populations, how tightly can a mean abundance ratio constrain the duration of star formation?

Beverage et al. approached the problem from a different angle. They used abundance relations in Milky Way stars to estimate the contributions of different nucleosynthetic processes. Starting from Mg and Fe, they predicted other elemental abundances in quiescent galaxies in SDSS, LEGA-C and JWST/SUSPENSE. Many α and iron-peak elements followed the predictions. Larger discrepancies appeared for N, Sr, Ba and, at redshift 2, C. The model did not explicitly include enrichment by asymptotic giant branch stars [17].

We could ask an agent to search the literature by the timescale on which each element enters the interstellar medium. At fixed Mg and Fe, what do different enrichment histories predict for C and N? Translate those predictions into absorption features and test whether existing spectra can distinguish them. The Milky Way can guide what we measure next even if its formation history differs substantially from those of distant quiescent galaxies.

The Milky Way also offers a test of our inference methods. Khoperskov et al. constructed mock integrated spectra from a model constrained by Milky Way stellar observations. They recovered the broad star formation history along with bursts absent from the input [1]. One extension would preserve the known age and abundance distributions while varying aperture, wavelength coverage and resolution in turn. Applying high-redshift analysis methods would tell us when a short burst is identifiable and when false bursts arise. Generalisation to massive quiescent galaxies at early times would require a wider range of abundances, ages and spatial structures.

## 2. The limits of expertise and the current division of labour

Our discussion with GPT5.6 considered a succession of roles for scientists. As agents learn to write code, interpret results and design projects, people might move on to interpretation, project design and question selection in turn. This describes some current work. It gives little reason to assume that judgement, hypothesis generation or synthesis will remain exclusively human.

A practical question today is how many key decisions the team has already made before handing a task to an agent. For a cleaned catalogue, much of the expertise may already have gone into cross-matching, quality cuts and exceptions. An assessment of autonomy should record the starting product, who specified the competing models, where people intervened and who noticed neglected explanations.

In models of black-hole merger recoil with spins along the orbital axis, Islam and Wadekar found that domain guidance combined with iterative physical checks reduced prediction errors [2]. When testing a new agent, we should retain the checks and include the time spent designing and maintaining them in the cost of research.

## 3. Reliability, reproduction and independent validation

### 3.1 Quality of fit and recovery of physical parameters

One immediate question is how astronomers can understand an automated analysis well enough to judge when to trust it. GPT5.6 proposed measuring elapsed time to a trustworthy conclusion. Readable code and repeatable outputs make inspection possible. Every run can still share an incorrect background model, line-spread function or sample definition. It is also worth recording the time spent on corrections, which intermediate results were inspected, which analyses had to be repeated and how often a fault only came to light in external review.

Stargazer evaluated eight agents on 120 radial-velocity fitting tasks. The authors report cases in which a good statistical fit coexists with incorrect physical parameters [3]. A related distinction applies to established software. The pPXF documentation states that the approximate gas_flux_error neglects covariance between gas flux and nonlinear parameters [4]. If the significance of a weak line matters, we need to assess the effect of conditioning the error estimate on the fitted kinematics.

This suggests at least three levels of verification. Can another researcher reproduce the numbers given the same versions and inputs? On realistic simulations with known truth, how biased is the estimator and how often do its intervals cover the truth? Among physical explanations still compatible with the data, which observations could distinguish them? A study may answer any one of these questions while leaving the others unresolved.

### 3.2 Inferring neutral gas outflows from Na I D absorption

Consider our work on quiescent galaxies at high redshift [5]. First we need to establish whether excess Na I D absorption remains after subtracting the stellar spectrum. We can vary stellar templates, continuum treatment and masks. Next we ask whether the excess is blueshifted relative to the stars. This step also depends on the systemic redshift, wavelength zero point and doublet model.

A blueshift, together with the geometry of absorption against background starlight, supports consideration of a near-side outflow. Inferring whether gas escapes or could return requires additional assumptions about the gravitational potential, launch radius, projection and subsequent motion. A change in potential can substantially alter a return time while leaving the blueshift intact. A change in stellar templates may require repeating the entire inference.

A statement that an agent reproduced the paper conveys little of this distinction. It is more informative to list the measurements reproduced, the inferences sensitive to model changes and the conclusions that still lack direct observational tests. Section 7.4 maps these dependencies.

### 3.3 What can constitute an independent test in astronomy?

An agent can try many wavelength intervals, mass ranges and selection criteria on one dataset. If a trend is selected after seeing those results, a significance calculation for the final analysis alone ignores the search and can overstate the evidence. Experiments with scientific agents on synthetic and semi-synthetic problems have separated exploration from confirmation, using held-out data to control the false discovery rate [6]. The applicability of that design to astronomy depends on what the data share.

Splitting one field at random can test some sampling fluctuations. Both subsets share large-scale structure and photometric zero points. Two independent codes using the same stellar library can expose some implementation errors while sharing an abundance assumption. By contrast, an archival exposure excluded from the modelling can test a previously specified position or line flux. If looking at the exposure prompted the choice of target, it has already influenced selection.

In practice we should identify the errors most likely to change the claim and explain which of them an additional test addresses independently. For example, record sample definitions, the fit and a predicted range before the next field becomes available. A selection revised in response to the new results belongs back in exploratory analysis. For a rare source observed only once, the defensible result may be several compatible models and their distinct predictions for another observation.

Suppose an agent tries many mass and redshift bins in field A and finds lower stellar metallicities at higher redshift for quiescent galaxies of a given stellar mass. First identify an independent field B. Check that neither the researchers nor the agent used results from field B to select this trend, including results in papers or previous runs. Before inspecting B, choose a reference mass covered in both redshift intervals. Specify the quantity to test as the offset between the two mass–metallicity relations at that mass. Archive the selection, mass completeness limits, metallicity definition, fitting procedure and code version. Use the result in A and expected field-to-field variation to predict a range for the offset in B. Would the expected precision in B distinguish that offset from zero?

If the uncertainty interval in B accommodates both possibilities, the test is inconclusive. A precise result near zero outside the predicted range would prompt us to revisit selection, environment and the extent of the search in A. Agreement would increase confidence that the trend recurs in another field. Yet an age-dependent bias in a shared stellar library could produce similar redshift trends in both fields. Testing that possibility would require another library or spectral features with a different sensitivity to the assumptions in question.

### 3.4 Why new observations and wide surveys may gain value

If reanalysing an archive takes little researcher time, we may soon have several internally consistent interpretations of the same data. We can also learn why they all fit. Repeated fits cannot restore spatial information lost when a spectrum fails to resolve a velocity field. An observation that can distinguish two models then gains value relative to another similar analysis. Repeated searches also draw down the supply of samples available for independent tests. Unreleased survey fields give us a chance to record predictions before we know the outcome. Both arguments depend on what the new data add. Longer exposures alone may yield little.

For a targeted JWST observation we can compare candidate models under the proposed observing conditions. If unresolved rotation produces a broad component, how should line width change with spatial resolution and aperture? If the predictions of rotation and outflow models still overlap substantially after applying the expected point-spread function, slit geometry and noise, more of the same exposure may do little to distinguish the mechanisms.

For a wide survey such as Roman, part of the scientific return comes from characterising the parent population. Representative spectroscopy restricted to colour-selected quiescent candidates can estimate purity but leaves completeness poorly determined. The SDSS quasar survey sampled point sources across colour space spectroscopically to estimate the number missed by standard selection [7]. Consider a hypothetical sample of 100 candidates with 80 confirmed quiescent galaxies. Completeness is 80% if a further 20 quiescent galaxies were missed, and only 40% if 120 were missed. Purity is 80% in both cases.

### 3.5 A proposed application to quiescent galaxy selection with Roman

Suppose we give an agent several days to adjust photometry, colour cuts and quality flags on one deep field. It may well find a selection that outperforms our usual one there. It may also have exploited a photometric zero-point error specific to the field or learnt which objects are easiest to obtain spectroscopic redshifts for. Applied across Roman, a selection whose efficiency varies from field to field could mimic an environmental dependence of the number density of quiescent galaxies.

We could test this risk. The Deep tier of Roman’s High-Latitude Wide-Area Survey lies within the Medium footprint [8]. In part of the overlap, degrade the deeper images to the shallower depth, repeat detection and photometry, and ask the agent to trace lost sources. Keep each selection it tried and the reasons for changing it. Before examining a separate field, freeze the agent’s preferred procedure and the researchers’ usual one. With equal spectroscopic follow-up budgets, ask whether each meets a prespecified purity target and compare their completeness. The deep and shallow images cover the same sky. They help identify losses but cannot independently validate the classifications. Dusty star-forming galaxies could pass both selections.

In the new field, sample spectroscopic targets by colour, magnitude and selection by each procedure. Reserve time for objects rejected by both. Weight by the sampling probabilities in each stratum. This will not remove bias if one population is especially prone to redshift failures. Retain the failures and bound completeness under different classifications of these objects. If the agent’s advantage disappears, we cannot simply carry over its original error estimates. For questions we have yet to imagine, intermediate products, flags and selection histories also allow later investigators to reconstruct what was missed.

## 4. Education, careers and scientific judgement in the age of AI

If students delegate fitting, debugging and diagnostics, we cannot assume that judgement will follow automatically. Detecting a wrong sampling distribution, a unit error, a bad mask or an implausible posterior is part of developing intuition. The proposal by GPT5.6 to separate training tasks from production tasks still seems useful.

Production can cover every spectrum automatically. For training, select a few cases with residual emission, excessive sky subtraction or unreliable error spectra. Ask students to predict the affected quantities before giving them two-dimensional spectra and fit results to diagnose. Evaluate training on new objects, counting missed errors, unfounded alarms and cases in which uncertainty was correctly retained.

With higher productivity, institutions could expand a programme with the same staff or sustain it with fewer people. If entry-level positions decline while independent reviewers still need years of training, which projects will give future researchers that experience? The rate of task automation alone tells us little about the number or structure of jobs.

## 5. Knowledge production, authority and personal understanding

GPT5.6 distinguished producing knowledge, deciding what to pursue and acquiring understanding oneself. A later question was whether we had romanticised the process of acquiring knowledge personally. The satisfaction of making a table by hand tells us little about the fitness of an industrially made table for use. Similarly, a scientist may benefit from reconstructing an argument personally. Whether that participation improves the conclusion is a separate question.

The conditions under which human involvement improves research are open to empirical study. Can an instrument specialist reviewing a result independently catch mistakes shared by several automated pipelines? For a fixed time budget, would another modelling team or an independent calibration be more effective? The answers may vary by task and change with technology. Even measurable gains from participation in some tasks provide little basis for extrapolation to every future task.

We leave two broader questions open. Even if a system could predict the return on competing observations accurately, who should decide how to divide telescope time among precision measurements, high-risk exploration and public data infrastructure? If a theory passes independent tests and makes successful predictions, but people grasp only approximations to it, in what sense does the scientific community understand it? These questions concern authority and the distinction between prediction, explanation and understanding [9]. A four- or five-year technology forecast would settle neither.

Individual learning and a community’s capacity for scrutiny also warrant separate consideration. A student can benefit from deriving a known result. Even when everyone understands the summary, independent review is difficult if only the original team can access the data, run the model or change the assumptions. Data access, computing resources and disclosure of methods are observable conditions for such review.

## 6. Understanding and using results produced by agents

In his account of the proof of Sendov’s conjecture, Terence Tao used “digestion” for the work of placing the proof in the literature, simplifying the argument and extracting its main ideas. That work also involved AI [10]. In astronomy a comparable task is to establish when a result can be used to address a different question.

Consider two studies reporting different stellar mass-metallicity relations. Are they constraining total metallicity, iron abundance or the combined response of particular features to several elements? Solar reference values, apertures, age weighting and sample selection also matter. With overlapping spectra we could vary the measurement method on fixed objects, then change the sample at fixed method. Until these effects have been examined it is difficult to attribute a difference between the published relations directly to redshift evolution.

## 7. Work I think is worth doing in the near term

### 7.1 Enabling agents to take over research tasks

As general-purpose agents take on more tasks, is it still worth investing much time in specialised agents? GPT5.6 cited SimAgents, which extracts simulation parameters from papers and checks the configuration [11]. Two tasks are easily conflated here. One is finding the value the authors used. The other is expressing it in a parameter file that a particular simulation code will interpret correctly. Even a correctly copied number can come with incompatible units, parameter dependencies or version-specific defaults. The checks against software manuals in SimAgents illustrate what it takes to turn a description in a paper into a runnable analysis.

I would prefer to try putting that expertise into software and tests any agent can use. Starting with NIRSpec products from the DAWN JWST Archive (DJA) [12], we could associate each target with exposures, microshutter positions, extraction apertures and calibration versions. In our proposed multi-shutter extraction software, two observations of the same galaxy might cover different physical regions. To compare the centre and outskirts, the software should show the coverage of each exposure before combining them and stop if their spatial correspondence is uncertain. That test will still be useful when we change agents. Could another researcher and agent, without our chat history, identify the data we used and explain why we kept certain exposures separate?

We could evaluate the extra investment in a specialist by giving both agents the same software, documentation, tests and time budget, then asking them to process observations unseen during development. Record incorrect combinations of exposures, unwarranted rejections of good data and requests for human intervention. If the specialist consistently reduces these errors across datasets and underlying models, compare that benefit with the continuing cost of maintenance.

### 7.2 Enabling researchers to check an inference

In a distance measurement studied by Wang et al., the paper described a parallax zero-point correction, but agents initially missed its effect on the result [13]. Our BaStA stellar population analysis poses a related question. Which objects have several measured age-sensitive indices but a fit that ultimately uses only Hβ for age? We need to distinguish wavelength coverage, failed quality cuts, indices outside the model domain and choices among alternative indices by the fitting code. A final parameter table rarely preserves these distinctions.

If emission infill might affect joint age and metallicity constraints, first vary the emission correction on fixed objects and examine shifts in the joint posterior. Then exclude objects relying on Hβ alone and record changes in mass and redshift distributions. The first comparison probes the measurement. The second changes the sample as well. A platform allowing both comparisons would support closer scrutiny than one limited to regenerating the final plot.

### 7.3 How we publish and assess research

Establishing how much confidence to place in a single sentence of a published paper often still requires emailing the authors. The spectra may be public and the paper may list the available age indicators, yet the parameter table tells us little about which indices entered each galaxy’s fit. Even with the code, we need the model version, masks and a record of exceptions handled by hand. Otherwise another group may struggle to locate the source of a disagreement in the measurements, selection or physical interpretation.

This also limits peer review. A stellar population expert may recognise the risk of Hβ emission infill but can hardly repeat the reduction, selection and fitting from raw spectra in a single review. If another team later finds a problem with an independent reduction, readers of the original paper may never see the follow-up. A PDF can preserve the authors’ argument in full. A static figure makes it difficult to trace a rejected object or see which part of the plot changed in response to a later challenge.

Astronomy journals already publish data behind figures [14]. Recent proposals also archive code, the environment and instructions for agents [15]. We propose keeping the PDF for human readers and using Markdown to explain why each choice was made, what was tried and which objects the conclusion applies to. Give the claim and the relevant figure panel stable identifiers. Use JSON to link them to per-object measurements, exclusions and their reasons, uncertainties, weights and software versions. A Python package should regenerate the panel from specified inputs and let readers change one assumption at a time. Where redistribution is restricted, supply archive identifiers, access conditions and retrieval instructions.

### 7.4 Tracing a claim upstream and downstream

Suppose I read that some outflowing gas could return. How much of this follows from observations, and how much depends on the galaxy’s potential? We imagined being able to select the sentence to reveal its upstream measurements, assumptions and original spectra. Select a measurement to see which downstream claims and figures use it. In the Na I D example from Section 3.2 [5], solid arrows show where a result is used. Dashed arrows show additional inputs or assumptions. The identifiers are illustrative.

```mermaid
flowchart TD
  A["Stellar templates and continuum"] -.-> C10["C10 · Excess Na I D absorption remains"]
  C10 --> C11["C11 · Absorption is blueshifted relative to the stars"]
  B["Systemic redshift and wavelength zero point"] -.-> C11
  C11 --> C12["C12 · Consistent with a near-side neutral outflow"]
  D["Sightline geometry and rotation model"] -.-> C12
  C12 --> C13["C13 · Some gas could return"]
  E["Gravitational potential and launch radius"] -.-> C13
  C11 --> C14["C14 · Fraction of the sample with a blueshift"]
  F["Sample definition and detection criteria"] -.-> C14
```

Working back from C13, if only the potential changes, we must recalculate whether the gas could return. The blueshift C11 and the fraction C14 stand. Conversely, suppose recalibrating the wavelength zero point makes one velocity offset consistent with zero. Even if excess absorption C10 persists, the source no longer counts as a secure blueshift. Both the outflow interpretation and the sample statistic need review. Flagging a downstream result for review leaves open whether it will change.

The figure could be generated from a companion claims.json file recording each claim’s upstream identifiers, evidence, assumptions, alternatives and status. In the proposed online edition, selecting C11 would take us to the doublet fit, uncertainties and velocity sign convention. Knows has proposed linking claims, evidence, provenance and relations in a companion file [21].

The same links could extend across papers. Two studies cite the original article. One mentions outflows in its introduction. The other takes the velocity from C11 as a model input. Only the latter needs to identify the version of C11 it used. If the wavelength calibration changes, an agent can locate the calculations that need review. If the disagreement concerns only the potential in C13, readers can see that the measured blueshift remains uncontested.

### 7.5 How can readers challenge a published claim?

Quantum Economics Notes (QEN) is experimenting with a format that resembles a scholarly forum [18]. Authors list their main claims separately. An AI system checks the claims, references and numbers and produces a verification report. The editor judges the methods and significance of the work and decides whether to accept it. QEN explicitly describes its process as operating without conventional external peer review. Readers can use their own AI to draft a signed rebuttal or contribute evidence and remain responsible for its contents. Comments that pass verification and editorial review receive their own numbers and appear under the article. The authors can reply or publish a revised version [19].

An astronomy comment could ask a single question. Does the metallicity trend with redshift persist after excluding galaxies whose ages rely on Hβ alone? The commenter could attach the change to the analysis, the affected targets and the recomputed figure. If the authors suspect a change in the mass distribution, they could respond with a mass-matched comparison. If the trend returns, the discussion shifts to sample representativeness. The change after excluding a subset cannot by itself establish a bias in the Hβ measurements. In the system we envisage, anyone opening the figure could find the original version, the challenge and the reply, and see exactly where the inferences diverge.

AI will also make it cheap to produce large numbers of poorly founded objections. We would ask commenters to identify the version and claim, specify the new evidence and supply a calculation or observation that others can check. Agreement among agents using the same stellar templates cannot rule out biases shared by those templates. To judge whether open discussion improves review, we should ask how much sooner consequential errors come to light and who bears the cost of checking the challenges.

### 7.6 How should we assess a researcher’s contribution?

When agents can quickly produce several papers from one dataset, publication counts tell us even less about the problems a researcher solved independently. Journal prestige tells us little about who caught a shared calibration error, designed an observation that distinguished two explanations or found a counterexample that made the team withdraw an overstatement. The San Francisco Declaration on Research Assessment (DORA) has long advocated assessing work on its merits and recognising outputs such as data and software [20]. Agents make this longstanding problem more pressing. For hiring and promotion, researchers could select a few contributions, document a judgement they made and explain how it changed our understanding of a physical question.

At the end of 2027 we could revisit this discussion with a publication experiment. Give the same materials to researchers and agents unfamiliar with the project. Can they reproduce the numbers, discover planted faults and identify the interpretations affected? Record elapsed time and requests for assistance. Faster installation alone would establish an improvement in software handover. A reduction in incorrect physical inferences would need separate evidence.

## References

References apply to both texts. Web resources accessed 28 and 30 December 2026.

1. Khoperskov, S. et al. (2026). [The Milky Way as a distant galaxy: an IFU and panchromatic view](https://arxiv.org/abs/2606.14973). arXiv:2606.14973.
2. Islam, T. & Wadekar, D. (2026). [Validating Autonomous Scientific Modeling: Agent Skills and Black-Hole Recoil Prediction](https://arxiv.org/abs/2612.10544). arXiv:2612.10544.
3. Liu, X., Zhang, T. J., Schölkopf, B., Jin, Z. & Menou, K. (2026). [Stargazer: A Scalable Model-Fitting Benchmark Environment for AI Agents under Astrophysical Constraints](https://arxiv.org/abs/2604.15664). arXiv:2604.15664.
4. Cappellari, M. [pPXF 9.4.5 documentation. Output parameters, gas_flux_error](https://pypi.org/project/ppxf/9.4.5/). Python Package Index.
5. Zhu, P. et al. (2026). [There and back again? Neutral outflows in z~3.5 quiescent galaxies](https://arxiv.org/abs/2602.17767). arXiv:2602.17767.
6. Liu, Z. et al. (2026). [Controlling False Discoveries via Auditing Scientific Agents](https://arxiv.org/abs/2612.23740). arXiv:2612.23740.
7. Vanden Berk, D. E. et al. (2005). [An Empirical Calibration of the Completeness of the SDSS Quasar Survey](https://arxiv.org/abs/astro-ph/0501113). arXiv:astro-ph/0501113.
8. Space Telescope Science Institute. [High-Latitude Wide-Area Survey. Deep tier field selection and overlap with the Medium tier](https://roman-docs.stsci.edu/roman-community-defined-surveys/high-latitude-wide-area-survey). Roman User Documentation.
9. Ting, Y.-S., Curtis-Trudel, A. & Yao, S. (2026). [What Understanding Means in AI-Laden Astronomy](https://arxiv.org/abs/2601.10038). arXiv:2601.10038.
10. Tao, T. (12 August 2026). [A digestion of the proof of Sendov’s conjecture](https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/). What’s new.
11. Zhang, X. et al. (2025). [Bridging Literature and the Universe Via A Multi-Agent Large Language Model System](https://arxiv.org/abs/2507.08958). arXiv:2507.08958.
12. DAWN JWST Archive. [NIRSpec spectra. Data products and spectroscopy reduction](https://dawn-cph.github.io/dja/spectroscopy/nirspec/). DJA documentation.
13. Wang, Y. et al. (2026). [Reconstructing Implicit Scientific Knowledge: Evaluating LLM Agents through End-to-End Reproduction of Astronomy](https://arxiv.org/abs/2609.35900). arXiv:2609.35900.
14. AAS Journals. [Data Guide, Section 2. Data Behind Figures](https://journals.aas.org/data-guide/). American Astronomical Society.
15. Lu, S. & Qi, X.-L. (2026). [Agentic Publication Protocol: An Attempt to Modernize Scientific Publication](https://arxiv.org/abs/2606.27386). arXiv:2606.27386.
16. Nidever, D. L. et al. (2014). [Tracing chemical evolution over the extent of the Milky Way’s Disk with APOGEE Red Clump Stars](https://arxiv.org/abs/1409.3566). arXiv:1409.3566.
17. Beverage, A. G. et al. (2026). [Are Nucleosynthetic Yields Universal? Interpreting the Multi-Elemental Abundances of Quiescent Galaxies over Cosmic Time Using Milky Way Stars](https://arxiv.org/abs/2605.03000). arXiv:2605.03000.
18. Quantum Economics Notes. [Human authors, AI verification, open challenge](https://www.quantecon.ai/qen). QEN editorial process.
19. Quantum Economics Notes. [Submission guidelines](https://www.quantecon.ai/guidelines). Quantum Economics AI Lab.
20. DORA. [San Francisco Declaration on Research Assessment](https://sfdora.org/read/). Declaration and recommendations.
21. Yu, G. & Wang, X. (2026). [Knows: Agent-Native Structured Research Representations](https://arxiv.org/abs/2604.17309). arXiv:2604.17309.
