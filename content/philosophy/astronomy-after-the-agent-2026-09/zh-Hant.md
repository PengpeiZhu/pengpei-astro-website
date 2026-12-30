由一次關於 AI、天文學與科學理解的對話整理而成

## 引言：從不太可靠的助手，到可以獨立執行研究的智能體

2023 年，用語言模型做天文學，往往意味著讓它快速解釋一個概念，或者寫一小段 Python，然後自己逐行檢查。一個簡單的 Monte Carlo 採樣錯誤，就足以提醒你：它有用，但更像一個需要謹慎使用的參考工具。僅僅幾年之後，能夠交給 AI 的任務單位已經發生了巨大變化。我們不再只是讓它寫代碼，而是可以越來越直接地說：去找公開數據，檢查數據產品，完成擬合，比較模型，生成診斷圖，並返回一份可讀的科學結果。

這正是許多天文學家既興奮又焦慮的原因。如果一個智能體可以在幾小時內完成過去需要學生或博士後幾個月的工作，那麼問題就不再只是“怎樣用好一個更強的工具”，而是“科學工作的結構會變成甚麼樣”。哪些工作仍然屬於人類？哪些工作應該保留給人類？如果未來的智能體不僅會做技術和數學工作，也能進行科學判斷、項目設計和整體性的概念理解，那麼人類為甚麼還要學習和研究天文學？

## 一、從執行任務，到主導完整的科學調查

最重要的變化並不是“代碼寫得更好了”，而是可委託任務的尺度在不斷擴大。今天的指令可以是“用 pPXF 擬合這個星系”；更進一步的指令則可能是：“檢驗這批星系中的寬發射線是否真的需要 outflow 解釋，比較其他可能的模型，量化選擇效應，判斷哪些結論在合理的分析選擇下仍然成立，並提出能夠區分剩餘解釋的後續觀測。”

這會改變科研的時間成本。過去因為人力太貴而很難系統完成的事情，現在可能變得常規：在不同數據縮減產品上重復分析，同時嘗試多個模型族，系統做 injection test，追蹤異常源，或者用新方法重新分析舊樣本。真正重要的收益，不只是“同一篇論文更快做完”，而是我們開始有能力提出規模更大、條件更多、驗證更完整的問題。

這種方向已經在具體的天文學系統中出現。SimAgents 是一個多智能體框架，可以從文獻中提取宇宙學模擬參數，檢查其物理與軟件一致性，並轉換為可執行配置 [1]。CosmicAI 的 MANNA 則把 NOIRLab 與 NRAO/ALMA 等專業天文檔案通過標準查詢協議暴露給 LLM 客戶端 [2]。與此同時， DAWN JWST Archive（DJA）這樣的公開資源提供統一縮減的成像和光譜數據產品，使“從檔案檢索到科學分析”的端到端流程越來越容易被自動化 [3]。

但廉價的探索必須配合嚴格的確認。一個能夠嘗試成千上萬條分析路徑的系統，也能夠生成成千上萬個看起來合理的故事。因此，未來的科學流程必須重視 provenance、審計記錄、獨立驗證，以及對失敗路徑的保存。終點不能只是漂亮的表格和整潔的圖。一個結果只有在我們知道它為甚麼可信時，才真正成為科學知識。

## 二、人類專長的邊界會不斷向上移動，但未必有一個永遠安全的位置

一種很自然的想法，是不斷把人的角色向“更高層”移動：AI 寫代碼，人來解釋；AI 會解釋，人來設計項目；AI 會設計項目，人來把握大局、選擇重要問題。這個描述對近期的轉型非常有用，但它並不是一個可靠的長期理論。

我們沒有充分理由假設，科學判斷、假設生成、知識綜合和大型項目管理會永遠是人類專屬能力。如果未來系統在這些方面也做得更好，那麼天文學完全可能進入這樣一個階段：生產新的天文知識本身，不再需要人類參與。與其不斷尋找一個“機器永遠做不了的最後任務”，不如直接承認這個可能性。

這並不意味著今天的系統已經可以自主完成完整科學研究。但近期的一些案例已經顯示，前沿模型可以在數學和多個科學領域的真實研究問題中貢獻非平凡的步驟，同時這些結果仍然需要專家驗證 [6]。

**人類是否重要，和人類是否在科學生產中不可替代，是兩回事。**

這個區分很重要。一個人不需要在能力上勝過機器，才配擁有自主性、教育資源、研究機會和有意義的生活。同時，這也不等於承諾今天的每一種學術職位都會永久存在。保障人的價值，與維持現有的學術就業結構，是兩個不同的問題。

## 三、真正稀缺的將是可信性：AI 科學需要新的驗證結構

自動化分析的速度，不應該按“多久能生成第一份像樣的報告”來計算，而應該按“多久能得到可信的結論”來計算。整潔、可讀的代碼當然重要，因為它更容易被檢查；但代碼整潔並不能證明背景模型合理，也不能證明儀器線展寬被正確處理，選擇效應可以忽略，或者誤差模型真的覆蓋了關鍵的協方差。

一個很具體的天文學警示來自 Stargazer：這是一個包含 120 個徑向速度模型擬合任務的智能體評測環境。對八個前沿智能體的測試表明，統計上擬合得很好，並不意味著能夠恢復正確的物理參數；這直接展示了“數值優化成功”和“物理推斷正確”之間的差距 [4]。即使是成熟的天文軟件也明確提醒類似問題：pPXF 文檔指出，其正式的發射線流量誤差忽略了與非線性參數之間的協方差，並建議使用 bootstrap 獲得更可靠的誤差 [5]。

因此，未來天文學需要的是針對具體任務的評估，而不是籠統爭論“AI 到底可不可靠”。測試集應該同時包含普通案例、病態案例、已知的 injected signal，以及那些正確答案本來就應該是“不確定”或“不可識別”的問題。重要結論應該能夠經受 blind test、替代標定、獨立實現，以及未參與原解釋構建的新數據。

這些驗證工作本身也可以大量自動化。關鍵不是必須有人逐行讀代碼，而是“驗證”必須帶來真正新的證據。讓同一個系統用另一種說法再次贊同自己的分析，並不構成獨立檢查。一個穩健的科學系統需要對抗性的結構：不同的方法、不同的數據，或者不同的優化目標，能夠主動暴露失敗。

## 四、教育與職業：不能因為生產被自動化，就失去成為專家的路徑

這裡還有一個訓練問題。如果學生把所有擬合、debug 和診斷工作都交給 AI，我們不能假設科學判斷力會自動長出來。科研中那些麻煩、瑣碎、令人沮喪的部分，過去也恰恰是人們學習“哪裡可能出錯”的地方。發現隨機數分布用錯、單位錯位、mask 有問題，或者 posterior 明顯不合理，本身就是建立直覺的過程。

解決辦法不是為了訓練而故意保留低效，而是把“訓練任務”和“生產任務”分開。學生仍然應該親自推導一些關鍵結果，實現簡單模型，恢復已知信號，診斷故意設置的錯誤分析。他們不必再花幾個月重復可以自動完成的軟件勞動，但必須保留足夠的第一手經驗，才能真正挑戰一個複雜的自動化結果。

就業問題更困難。生產率提高並不保證同樣數量的天文學家仍然會被雇傭。機構可以把新增能力用來做更雄心勃勃的科學，也可以選擇用更少的人完成類似產出。最糟糕的一種平衡，是初級崗位減少、論文產量急劇增加，同時真正用於驗證和消化結果的時間越來越少。避免這種結果需要制度選擇，而不是技術樂觀。

## 五、如果 AI 已經會做全部科學，人為甚麼還要研究天文學？

不妨把這個思想實驗推到極端：一個自主系統可以提出更好的理論，設計觀測，運行儀器，檢驗替代解釋，並且比人類團隊更可靠地解釋結果。在這樣的世界里，加入一個人類未必會讓科學結果更好。那麼，人還剩下甚麼？

可以把我們今天經常混在一起的三件事分開：生產知識、決定追求甚麼，以及親自獲得理解。第一件事原則上完全可能高度自動化。第二件事卻不只是另一個“誰更聰明”的能力競賽。一個系統也許更擅長預測哪一個觀測項目能夠最大化 scientific return，但能力更強並不會自動賦予它決定一個共同體“應該重視甚麼”的正當性。人們完全可能選擇把一部分觀測資源留給高風險探索、教育、公共參與，或者那些文化價值很高、但無法簡單用 expected information gain 衡量的問題。

第三個區別更加個人化。“一個系統已經發現這個星系是如何演化的”和“我真正理解了這個星系是如何演化的”，不是同一件事。前者不會自動帶來後者。一個學生推導一個早已知道的公式，依然是在進行真實的智力活動，即使這並沒有推動知識前沿。同樣，未來的天文學家也可以重新調查一個問題、重建解釋、形成真正的理解，即使智能體早就知道答案。

一篇近期的天文學觀點文章把這個問題明確分成 prediction、explanation 和 understanding，並強調 AI 進入天文學不僅是工程問題，也是科學共同體必須面對的認識論問題 [9]。

**答案已經存在，和我們真正理解這個答案，是兩種不同的價值。**

這並不意味著“發現新東西”不重要。對很多科研人員來說，真正貢獻前所未知的知識，正是科學最有吸引力的部分之一；如果這個前沿完全離開人類，那確實是一種真實的失去。我們也不能保證所有未來科學都能被人類完全理解。有些理論也許只能被壓縮成可用的近似，而無法完整裝進一個人的認知尺度。但即使人類理解不再是發現本身的必要條件，它仍然可以是一個合理而重要的科學目標。

## 六、從 AI 發現，到人類“消化”科學

Terence Tao 最近在數學中使用了“digestion（消化）”這個詞來描述一個相似的轉變。在討論一個 AI 輔助完成的 Sendov 猜想證明時，他強調的工作包括：把證明放回已有文獻的語境中，簡化論證，提煉主要想法，並把一個機器生成的對象變成數學家真正能夠理解和使用的知識。這裡的“消化”並不只是科普，而是為結果建立可理解的結構。 [7,8]

天文學可能在更大規模上遇到同樣的問題。如果智能體產生可靠結果的速度超過整個共同體吸收它們的速度，那麼真正的瓶頸就會變成注意力和理解力。文獻增長速度可能遠遠超過任何個人能夠追蹤的範圍。在這種情況下，綜合、壓縮和建立概念地圖，會成為極其重要的科學活動。

但“消化”也不是一個永遠安全的人類崗位。AI 最終也可能比大多數人更擅長總結、放入語境、教學和解釋。如果那一天到來，我們不應該把“消化科學”當作就業保護來辯護。它真正值得保護的理由，是它可以成為科學面向人的目標：幫助人類和已經被發現的世界建立真實的理解關係。

## 七、如果未來只剩下“科普漫畫”，問題到底在哪裡？

最讓人不安的未來很容易想象：自動化望遠鏡和科學智能體持續產生新的宇宙知識，而人類社會主要通過輕鬆、漂亮的圖文或動畫接收“本周最新發現”。問題並不是漫畫本身。好的圖示完全可以承載真實洞見。真正的問題，是人被限制在摘要層面，無法再進入證據、假設、替代解釋和推理過程。

一個更好的系統，應該讓 AI 不只是“回答問題”，而是允許人不斷向更深處走。一個讀者可以從簡單解釋開始，然後查看競爭假設，修改前提，復現一個簡化分析，直接看相關的光譜或圖像，最終逐步走到能夠自己預判模型行為的程度。智能體仍然可以完成絕大多數計算，但它優化的目標不再是“盡量減少人的參與”，而是“盡量增加人的理解”。

這個願景不需要假裝人類仍然是科學生產的必要條件。它提出的是另一個要求：科學機構仍然要支持人類進入調查過程的能力。如果望遠鏡、檔案和高級推理系統都高度集中在少數組織手中，那麼人類可能生活在前所未有豐富的知識環境里，卻幾乎沒有能力參與知識的產生。這會是一種“科學產能極度繁榮，但認識論參與極度貧乏”的狀態。

## 結語：天文學也許最終是一種人和宇宙之間的關係

最深層的轉變，也許是人類科學的正當性從“必要性”轉向“價值選擇”。未來我們可能無法再說：“為了理解宇宙，我們需要人類天文學家。”我們需要說的是：“我們希望人類仍然有機會理解宇宙。”

這不是一個很小的語義變化。它意味著不同的科研制度、不同的教育方式，以及不同的成功指標。目標不應該只是把“每年產生多少新結果”最大化，而應該利用機器能力去擴大我們能提出的問題，提高結論的可靠性，並讓更多人能夠真正進入這些答案。

如果有一天 AI 幾乎完成了所有所謂的“實際工作”，人類的角色不應該退化成象徵性的簽字監督，也不應該只剩下被動觀看科普內容。人仍然可以是調查者、批評者、學習者、教師和科學文化的參與者。不是因為機器做不了這些角色，而是因為我們選擇認為“參與”和“理解”本身值得保留。到那時，天文學不只是一個生產宇宙事實的系統。它仍然可以是人類接觸宇宙、理解宇宙，並把宇宙納入自身思想生活的一種方式。

## 編輯說明

本文由一次關於AI智能體、天文學、科研職業與人類理解的對話整理、改寫而成。它是一篇思考性文章，而不是帶有明確時間表的技術預測。

## 注釋與參考資料

1. Xiaowen Zhang, Zhenyu Bi, Patrick Lachance, Xuan Wang, Tiziana Di Matteo, and Rupert A. C. Croft, “Bridging Literature and the Universe Via A Multi-Agent Large Language Model System,” [arXiv:2507.08958](https://arxiv.org/abs/2507.08958) (2025). Introduces SimAgents for extracting simulation parameters from papers, validating them, and translating them into executable cosmological-simulation configurations. / 介紹 SimAgents：從文獻提取模擬參數、進行物理與軟件一致性檢查，並生成可執行配置。
2. NSF-Simons AI Institute for Cosmic Origins (CosmicAI), “Making astronomical archives more accessible through AI: STABLE highlights,” MANNA section, accessed 11 September 2026. Describes MANNA (MCP Architecture for NOIRLab and NSF NRAO Archives), an interface allowing LLM assistants to query professional astronomical archives through IVOA protocols. / MANNA 項目說明：通過 IVOA 標準協議讓 LLM 助手訪問專業天文檔案。 <https://cosmicai.org/news/stable>
3. DAWN JWST Archive (DJA), “About the DJA” and “NIRSpec spectra,” accessed 11 September 2026. Documents the public, uniformly reduced JWST imaging and NIRSpec spectroscopic products used as an example of archive-to-analysis workflows. / DAWN JWST Archive 的公開數據產品與引用說明。 <https://dawn-cph.github.io/dja/about/summary/> ; <https://dawn-cph.github.io/dja/spectroscopy/nirspec/>
4. Xinge Liu, Terry Jingchen Zhang, Bernhard Schölkopf, Zhijing Jin, and Kristen Menou, “Stargazer: A Scalable Model-Fitting Benchmark Environment for AI Agents under Astrophysical Constraints,” [arXiv:2604.15664](https://arxiv.org/abs/2604.15664) (2026). Evaluates eight frontier agents on 120 radial-velocity fitting tasks and reports a persistent gap between statistical fit quality and recovery of correct physical parameters. / 在 120 個徑向速度擬合任務上評估八個前沿智能體，展示統計擬合與正確物理推斷之間的差距。
5. Michele Cappellari, “Full spectrum fitting with photometry in pPXF: stellar population versus dynamical masses, non-parametric star formation history and metallicity for 3200 LEGA-C galaxies at redshift z≈0.8,” MNRAS 526, 3273-3300 (2023), [arXiv:2208.14974](https://arxiv.org/abs/2208.14974); and the pPXF documentation. The documentation notes that gas_flux_error ignores covariance with nonlinear parameters and that bootstrapping can provide more accurate errors. / pPXF 文檔關於發射線流量誤差與 bootstrap 的說明。 <https://pypi.org/project/ppxf/>
6. Sébastien Bubeck et al., “Early science acceleration experiments with GPT-5,” OpenAI, 20 November 2025. A collection of expert-validated case studies in which GPT-5 contributed concrete steps to ongoing research, while also documenting limitations and the need for expert oversight. / 一組經專家驗證的真實科研案例，同時記錄模型局限與專家監督的重要性。 <https://openai.com/index/accelerating-science-gpt-5/>
7. Terence Tao, “A digestion of the proof of Sendov’s conjecture,” What’s new, 12 August 2026. Discusses the work of placing an AI-assisted proof in context, simplifying it, and extracting the main ideas. / 關於 AI 輔助證明之後“消化”工作的具體討論。 <https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/>
8. Terence Tao, “Terence Tao on AI - a living summary,” updated 9 September 2026, including material related to his ICM 2026 lecture “Mathematics in the age of AI.” / Tao 對 AI、數學實踐與 human understanding 的近期綜合觀點。 <https://teorth.github.io/tao-web/ai-views-interview.html>
9. Yuan-Sen Ting, André Curtis-Trudel, and Siyu Yao, “What Understanding Means in AI-Laden Astronomy,” [arXiv:2601.10038](https://arxiv.org/abs/2601.10038) (2026). Discusses prediction, explanation, understanding, peer review, problem-finding, and epistemic norms for AI-integrated astronomy. / 關於 AI 時代天文學中的 prediction、explanation、understanding 與科學共同體規範。
