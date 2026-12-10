---
permalink: /
title: "He Sun - Homepage"
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
sidebar:
  - text: |
      <div style="max-width: 200px; margin-top: 1rem;">
        <script type="text/javascript" id="mapmyvisitors" src="//mapmyvisitors.com/map.js?d=S6lnUxM3STsU-1O4aSTlbZeeIqczCfvC2gCiSFPvTCE&cl=ffffff&w=a"></script>
      </div>
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<h1 id="about-me">About Me</h1>

Hi there, I am He Sun (孙贺). I am currently a Postdoc Fellow at [The University of Hong Kong](https://hku.hk), working with Prof. [Shinan Liu](https://www.shinan.info). I earned my Ph.D. from the [Department of Computer Science and Technology](https://cs.ustc.edu.cn/main.htm) & [Suzhou Institute for Advanced Study](https://sz.ustc.edu.cn/index.html) & [State Key Laboratory of Cognitive Intelligence](http://cogskl.iflytek.com/) at the [University of Science and Technology of China](https://ustc.edu.cn/) (USTC), supervised by Prof. [Mingjun Xiao](http://staff.ustc.edu.cn/~xiaomj/indexEN.html). Before starting my Ph.D, I was with the School of Cyber Science and Technology, USTC.

I am also lucky to have opportunities to collaborate with Prof. [Jie Wu](https://cis.temple.edu/~wu/) (Laura H. Carnell Professor, Temple University, Fellow of IEEE/AAAS), Prof. [Chengzhong Xu](https://personal.fic.um.edu.mo/czxu/) (Dean of [FIC](https://fic.um.edu.mo/) and [FEG](https://feg.um.edu.mo/), Chair Professor, University of Macau, Fellow of IEEE), Prof. [Zili Meng](https://zilimeng.com/) (Assistant Professor, HKUST), Prof. [Li Li](https://personal.fic.um.edu.mo/llili/) (Assistant Professor, University of Macau), [Wenhao Jiang](https://cswhjiang.github.io/) (Lead Researcher, Guangming Lab) and Prof. [Guoju Gao](http://web.suda.edu.cn/ggj/) (Professor, Soochow University).

My research interests include Mobile Computing & ML Systems/AI Infra (e.g., Efficient LLM training/inference & RAG serving, Efficient Agentic System, Data Matching, and Connected Vehicles, etc.), Reinforcement Learning (Bandits/MARL, etc.), and Privacy Preservation (Differential Privacy). I have published several academic papers in top-tier international conferences and journals, including IEEE INFOCOM, ACM SIGKDD, ACM Eurosys Shadow, ICML, TMC, TPDS, ICDCS, ICDM, TMLR, JCST, ICASSP, MASS, ICPADS, etc.

I am also a **Core Developer** of [InferSSD](https://github.com/wici-ai/inferssd), an open-source inference engine built on llama.cpp that runs models larger than RAM or VRAM by streaming MoE experts from SSD ([WiCi AI](https://wici.ai)). <a href="https://github.com/wici-ai/inferssd" aria-label="InferSSD on GitHub"><img src="https://img.shields.io/github/stars/wici-ai/inferssd?style=social" alt="InferSSD GitHub stars" height="20" style="display: inline-block; width: auto; margin: 0; vertical-align: middle;"></a>

Please don't hesitate to contact me if you are interested in collaborating on my research. [hesun@hku.hk](mailto:hesun@hku.hk)

<h1 id="-news">🔥 News</h1>

{% include news.html %}

<h1 id="-publications"><span id="publications-heading">📝 Publications</span></h1>

<sup>✉</sup> Corresponding author

## Preprints

<ul id="preprint-list">
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">Minghao Gan, **He Sun**, Yapeng Jiang, Chuan Wu, Shinan Liu. "Unifying Mixed-Precision KV Cache Policies for LLM Serving with Allotrope", Arxiv' 26 [[Paper]](https://arxiv.org/abs/2612.14202)</span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">Yin Xu, Yongbo Yang, **He Sun**<sup title="Corresponding author">✉</sup>, Miao Sun, Mingjun Xiao. "SMELL: Sparsity-aware Memory Efficient Federated Fine-tuning for Long-context LLMs", Arxiv' 26 [[Paper]](https://arxiv.org/pdf/2611.19349)</span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">**He Sun**, Shinan Liu, Siyuan Ma, Junhao Li, Mingjun Xiao, Wenhao Jiang. "Agent-Assisted Side-Channel Attacks on Non-Prefix KV Cache in RAG ". Arxiv' 26 [[Paper]](https://arxiv.org/abs/2606.21842)[[Twitter Post]](https://x.com/gastronomy/status/2069246521531396456)[[Paper Review]](https://www.dailysecurity.cn/topics/LLM-security-2/) </span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">**He Sun**, Shinan Liu, Li Li, Mingjun Xiao. "HillInfer: Efficient Long-Context LLM Inference on the Edge with Hierarchical KV Eviction using SmartSSD". Arxiv' 26 [[Paper]](https://arxiv.org/abs/2602.18750) [[Twitter Post]](https://x.com/WWVY/status/2026232659219804577) </span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">**He Sun**, Li Li, Mingjun Xiao, Chengzhong Xu. "Breaking the Boundaries of Long-Context LLM Inference: Adaptive KV Management on a Single Commodity GPU", Arxiv' 25 [[Paper]](https://arxiv.org/abs/2506.20187) [[Twitter Post]](https://x.com/rohanpaul_ai/status/1940335638714441872) (Related version is accepted by the Shadow PC of Eurosys 2026 Spring)</span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">**He Sun**, Junyuan Mao, Wenhao Jiang, Mingjun Xiao, Shinan Liu. "DataCupid: Stable Matching Repair for Training Data Acquisition with Delayed Feedback", Arxiv' 26 [[Paper]](https://arxiv.org/pdf/2610.12960)</span></li>
  <li markdown="span"><span style="font-family: Arial; font-size:medium;">Peichun Hua, **He Sun**, Zirui Zhuang, Qi Qi, Yiming Qiu, Shinan Liu, Yunming Xiao. "Tessera: Structure-Completed Evidence Units for Web Retrieval-Augmented Generation", Arxiv' 26[[Paper]](https://arxiv.org/pdf/2610.37080)</span></li>
  <li data-additional-publication markdown="span"><span style="font-family: Arial; font-size:medium;">Haotian Xu, Jinrui Zhou, Xichong Zhang, Mingjun Xiao, **He Sun**, Yin Xu. "SFedKD: Sequential Federated Learning with Discrepancy-Aware Multi-Teacher Knowledge Distillation", Arxiv' 25[[Paper]](https://arxiv.org/pdf/2507.08508)</span></li>
</ul>
  
## Selected Papers

<div id="publication-list">
{% include publications.html %}
</div>

<div id="book-chapters" markdown="1">

## Book Chapter
- Mingjun Xiao, Yin Xu, **He Sun**. ["Unknown Worker Recruitment in Mobile Crowdsourcing"](https://link.springer.com/chapter/10.1007/978-3-031-32397-3_3) in ["Mobile Crowdsourcing: From Theory to Practice"](https://link.springer.com/book/10.1007/978-3-031-32397-3), edited by Jie Wu and En Wang, 2023, (Part of the Wireless Networks book series)

</div>

<button type="button" id="publications-toggle" class="publications-toggle" aria-expanded="true" aria-controls="preprint-list publication-list book-chapters" hidden>See all publications</button>

<h1 id="-experiences">📝 Experiences</h1>

<div class='school-box'>
<div><img src='../images/hku.png' alt="sym" width="80"></div>
<div class='school-box-text' markdown="1">
2026 - now, a Postdoc Fellow working with Prof. [Shinan Liu](https://www.shinan.info/) in [NAISS lab](https://naisslab.github.io/).
Department of Data and Systems Engineering, mentored by [Professor Ning Xi](https://www.dase.hku.hk/people/n-xi), The University of Hong Kong, Hong Kong SAR, China.
</div>
</div>

<div class='school-box'>
<div><img src='../images/ustc.png' alt="sym" width="80"></div>
<div class='school-box-text' markdown="1">
2022 - 2026, a Ph.D. Research Assistant supervised by Prof. [Mingjun Xiao](http://staff.ustc.edu.cn/~xiaomj/indexEN.html).
School of Computer Science and Technology, mentored by Prof. [Xiangyang Li](https://cs.ustc.edu.cn/2020/0806/c23235a460096/page.htm)/State Key Laboratory of Cognitive Intelligence, mentored by Prof. [Enhong Chen](http://staff.ustc.edu.cn/~cheneh/), University of Science and Technology of China, Hefei, China.<br>
Dissertation: A Data Flow Synergistic Optimization System for the Fine-Tuning and Deployment of Personalized LLMs.
</div>
</div>

<div class='school-box'>
<div><img src='../images/iotsc.png' alt="sym" width="80"></div>
<div class='school-box-text' markdown="1">
2024 - 2026, a Research Assistant working with Prof. [Li Li](https://personal.fic.um.edu.mo/llili/) and Prof. [Chengzhong Xu](https://personal.fic.um.edu.mo/czxu/), mentored by [Yonghua Song](https://rto.um.edu.mo/biography/).

State Key Laboratory in the Internet of Things for Smart City, University of Macau, Macau SAR, China.
</div>
</div>

<div class='school-box'>
<div><img src='../images/ustc.png' alt="sym" width="80"></div>
<div class='school-box-text' markdown="1">
2020 - 2022, a Research Assistant supervised by Prof. [Mingjun Xiao](http://staff.ustc.edu.cn/~xiaomj/indexEN.html).
School of Cyber Science and Technology, mentored by Prof. [Nenghao Yu]([https://cs.ustc.edu.cn/2020/0806/c23235a460096/page.htm](https://scholar.google.com/citations?user=7620QAMAAAAJ&hl=zh-CN))/State Key Laboratory of Cognitive Intelligence, mentored by [Enhong Chen](http://staff.ustc.edu.cn/~cheneh/), University of Science and Technology of China, Hefei, China.<br>
</div>
</div>

<h1 id="-services">📖 Professional Services</h1>

## Conferences
- Reviewers of ICLR 2027, WWW 2027
- [STPC Member](https://imc26stpc.hotcrp.com/users/pc) of IMC 2026
- [Shadow TPC Member](https://2026.eurosys.org/shadow-program-committee.html#pc) of Eurosys 2026
- Eurosys 2025 [Artifact Evaluation Committee](https://2025.eurosys.org/artifact-eval-committee.html#pagetop)
- IEEE INFOCOM 2022 External reviewer
- IEEE INFOCOM 2023 External reviewer

## Journals
* Reviewer:
  - IEEE Transactions on Networking (ToN)
  - IEEE Transactions on Mobile Computing (TMC)
  - IEEE Transactions on Parallel and Distributed Systems (TPDS)
  - IEEE Transactions on Network and Service  Management (TNSM)
  - Pattern Recognition (PR)
* External reviewer:
  - IEEE Transactions on Service Computing (TSC)
  - IEEE Transactions on Big Data (TBD)
  - Information Science (InfoSci)
 
<h1 id="-honors-and-awards">🎖 Honors and Awards</h1>

## Honors
- Best Paper Award of IEEE MASS 2023 (2023.9)
- Suzhou Industrial Park Scholarship at USTC (2023.3)
- "Yang Yuanqing" Scholarship at USTC (Selecting 4 PhD students in the 2022 class of the School of Computer Science, 2022.12)
- 5 times first-class scholarship (2016-2020)
- "Shuguang" scholarship (2019.10)
- Outstanding graduate prize (2020.5)

## Competitions Awards
- Second Prize in China Software Open Source Innovation Competition (National College Green Computing) Contest-21 (Open source project innovation competition) by CCF, 2021.
- Outstanding Winner(Top-1) in National College Green Computing Contest-19 (Project Challenge) by CCF, 2019.
- Outstanding Winner(Top-3) in National College Green Computing Contest-18 (Project Challenge) by CCF, 2018.
- Third Prize in Math Competition for College Students, 2019. 
- Third Prize(Top-8) in Imagine Cup 2018 of Microsoft, 2018. 
- First prize in the National High School Mathematics Competition in Shandong Province, 2015.



<h1 id="-invited-talks">💬 Talks</h1>

- *2023.05*: &nbsp; IEEE INFOCOM 2023, 17-20 May, Stevens Institute of Technology, New York Area. [slides](https://ustc-sunny.github.io/INFOCOM2023_slides.pdf)
- *2024.07*: &nbsp; CIBD 2024, 20 July, State Key Laboratory of Cognitive Intelligence, USTC&iFlytek, Hefei. [Poster](https://ustc-sunny.github.io/CIBD2024_sunhe.pdf)

<h1 id="-Project">💻 Grants</h1>

- National Innovation and Entrepreneurship Program for College Students in China, The Research and Development of Parking Sharing System in Smart City, 2018.5-2020.5.: **Project leader**
- Project of National Natural Science Foundation of China, Research on Intelligent and Trusted Cooperation Mechanism of Mobile Group Intelligence Computing based on blockchain, 2022.01-2025.12: **Core member**
- Project of National Natural Science Foundation of China, Research on Key Technologies of Secure and Trusted Mobile Group Intelligence Sensing Data Trading System, 2019.01-2022.12：**Core member**
- Jiangsu Provincial Natural Science Foundation Project, Research on Key Technologies of Data Trading System based on Mobile Group Intelligence Perception, 2019.07-2022.0：**Core member**

<h1 id="-Misc">Misc.</h1>

- **Hobbies**: Sports: Football, Basketball, Ping Pong, etc.; Music: Folk Music, Rock Music, etc.; Calligraphy: Xizhi Wang, Runzhi Mao; Singing
- **Favorite**: Football team: Manchester City; NBA team: L.A. Lakers; Singers: Jay Chou, Lei Zhao, Eson, JJ, GEM, Leehom
- **Some Photos**: Traveling, Conference talk, and pet, etc.（Click to view the large image）
  <!-- 照片矩阵容器 -->
  <div class="photo-grid">
    <!-- 照片 1 -->
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/guilin.jpg" data-full= "../images/guilin.jpg">
      <div class="location-badge">Landscape of Guilin 📍 Guilin, Guangxi</div>
    </div>
    <!-- 照片 2 -->
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/newyork.png" data-full= "../images/newyork.png">
      <div class="location-badge">Statue of Liberty 📍 Manhattan, New York</div>
    </div>
    <!-- 照片 3 -->
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/infocom.png" data-full="../images/infocom.png">
      <div class="location-badge">INFOCOM 2023 📍 Stevens Institute of Technology, New Jersey</div>
    </div>
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/shenyang.jpg" data-full="../images/shenyang.jpg">
      <div class="location-badge">Xueliang
        Zhang's Former Residence with my love 📍 Shenyang, China</div>
    </div>
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/shanghai.jpg" data-full="../images/shanghai.jpg">
      <div class="location-badge">Huangpu River 📍 Shanghai, China</div>
    </div>
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/pipi.jpg" data-full="../images/pipi.jpg">
      <div class="location-badge">My Cat PiPi 📍 Macau/Zhuhai, China</div>
    </div>
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/changsha.jpg" data-full="../images/changsha.jpg">
      <div class="location-badge">沁园春·长沙, Mao's calligraphy 📍 Jinan, China</div>
    </div>
    <!-- 您可以在这里添加更多 .photo-item -->
    <div class="photo-item" onclick="openLightbox(this)">
      <img src="../images/xue.jpg" data-full="../images/xue.jpg">
      <div class="location-badge">沁园春·雪, Mao's calligraphy 📍 Jinan, China</div>
    </div>
    <div class="photo-item photo-item--kdd" onclick="openLightbox(this)">
      <img src="../images/kdd-2026-jeju.jpeg" data-full="../images/kdd-2026-jeju.jpeg" alt="Attending KDD 2026 in Jeju, South Korea" width="1024" height="768" loading="lazy">
      <div class="location-badge">KDD 2026 📍 Jeju, South Korea</div>
    </div>
  </div>

  <!-- 分隔线 (可选，增加视觉分离感) -->
  <hr style="margin-top: 40px; border: 0; border-top: 1px solid #eee;">
  
<!-- 灯箱模态框结构 -->
<div id="lightbox-modal" class="lightbox" onclick="closeLightbox()">
  <span class="close-btn">&times;</span>
  <img class="lightbox-content" id="lightbox-img">
  <div id="caption"></div>
</div>

<!-- CSS 样式 -->
<style>
  /* --- 矩阵布局 --- */
  .photo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 15px; 
    margin-top: 20px;
  }
  

  /* --- 单个照片容器 --- */
  .photo-item {
    position: relative;
    overflow: hidden; 
    border-radius: 8px; 
    cursor: pointer;
    aspect-ratio: 1 / 1; 
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  }

  /* --- 图片样式 --- */
  .photo-item img {
    width: 100%;
    height: 100%;
    object-fit: cover; 
    transition: transform 0.4s ease; 
    display: block;
  }

  /* --- 鼠标悬停放大效果 --- */
  .photo-item:hover img {
    transform: scale(1.15);
  }

  /* --- 地点标签样式 --- */
  .location-badge {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
    color: white;
    padding: 10px;
    font-size: 0.9em;
    text-align: center;
    opacity: 0; 
    transform: translateY(100%); 
    transition: all 0.3s ease;
    box-sizing: border-box;
  }

  .photo-item:hover .location-badge {
    opacity: 1;
    transform: translateY(0);
  }

  /* --- 灯箱 (Lightbox) 样式 --- */
  .lightbox {
    display: none; 
    position: fixed;
    z-index: 9999;
    padding-top: 50px;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgba(0,0,0,0.9); 
  }

  .lightbox-content {
    margin: auto;
    display: block;
    max-width: 90%;
    max-height: 80vh;
    border-radius: 5px;
    animation-name: zoom;
    animation-duration: 0.3s;
  }

  #caption {
    margin: auto;
    display: block;
    width: 80%;
    max-width: 700px;
    text-align: center;
    color: #ccc;
    padding: 10px 0;
    height: 150px;
    font-size: 1.2em;
  }

  .close-btn {
    position: absolute;
    top: 15px;
    right: 35px;
    color: #f1f1f1;
    font-size: 40px;
    font-weight: bold;
    transition: 0.3s;
    cursor: pointer;
  }

  .close-btn:hover,
  .close-btn:focus {
    color: #bbb;
    text-decoration: none;
    cursor: pointer;
  }

  @keyframes zoom {
    from {transform:scale(0)} 
    to {transform:scale(1)}
  }
</style>

<!-- JS 脚本 -->
<script>
  function openLightbox(element) {
    var modal = document.getElementById("lightbox-modal");
    var modalImg = document.getElementById("lightbox-img");
    var captionText = document.getElementById("caption");
    
    var img = element.querySelector('img');
    var fullSrc = img.getAttribute('data-full') || img.src; 
    var locationText = element.querySelector('.location-badge').innerText;

    modal.style.display = "block";
    modalImg.src = fullSrc;
    captionText.innerText = locationText + " - " + img.alt;
  }

  function closeLightbox() {
    var modal = document.getElementById("lightbox-modal");
    modal.style.display = "none";
  }
  
  document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
</script>
