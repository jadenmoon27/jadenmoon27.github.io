// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "When is another measurement worth collecting? Jaden Moon studies how heart rate and step counts help predict survey responses in SensorAssess.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Peer-reviewed publications, a non-archival workshop poster and preprints by Jaden Moon on wearable sensing and medical imaging.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae of Jaden (Minjae) Moon, Dartmouth College, B.A. in Computer Science expected June 2027.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-interspeech-2026-accepted-my-first-author-paper-when-does-quality-aware-multimodal-fusion-matter",
          title: 'INTERSPEECH 2026 accepted my first-author paper, “When Does Quality-Aware Multimodal Fusion Matter?”.',
          description: "INTERSPEECH accepted Jaden Moon’s paper on how multimodal fusion models use signal quality scores.",
          section: "News",},{id: "news-i-started-my-summer-undergraduate-research-fellowship-at-mayo-clinic-working-with-dr-wei-liu-on-radiotherapy-contour-evaluation",
          title: 'I started my Summer Undergraduate Research Fellowship at Mayo Clinic, working with Dr....',
          description: "Jaden Moon began a Summer Undergraduate Research Fellowship in radiotherapy contour evaluation at Mayo Clinic.",
          section: "News",},{id: "news-wellcomp-a-workshop-at-ubicomp-iswc-2026-accepted-my-first-author-paper-reliagate-reliability-routing-for-low-stakes-wearable-stress-prediction",
          title: 'WellComp, a workshop at UbiComp/ISWC 2026, accepted my first-author paper, “ReliaGate: Reliability Routing...',
          description: "The WellComp Workshop at UbiComp/ISWC 2026 accepted Jaden Moon’s paper on selective reporting for wearable stress prediction.",
          section: "News",},{id: "projects-reliable-multimodal-fusion",
          title: 'Reliable Multimodal Fusion',
          description: "How much does shuffling signal quality scores change balanced accuracy on StressID and CMU-MOSEI?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/01_reliable_multimodal_fusion/";
            },},{id: "projects-radiotherapy-segmentation-quality-assurance",
          title: 'Radiotherapy Segmentation Quality Assurance',
          description: "Two studies using public datasets examine how to rank organ outlines and identify cases that require review.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/02_radiotherapy_segmentation_qa/";
            },},{id: "projects-reliagate",
          title: 'ReliaGate',
          description: "When should a wearable device report a stress prediction?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/02_reliagate/";
            },},{id: "projects-resource-efficient-llm-adaptation-for-therapeutic-dialogue",
          title: 'Resource-Efficient LLM Adaptation for Therapeutic Dialogue',
          description: "Comparing the original and fine-tuned Llama 3.1 8B Instruct models on 1,753 held-out Therabot examples.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/03_therapeutic_dialogue_llm/";
            },},{id: "projects-ldaseg",
          title: 'LDASeg',
          description: "Dartmouth course research on latent diffusion for ambiguous medical image segmentation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/04_ldaseg/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
