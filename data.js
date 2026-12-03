const coursesData = [
    {
        "id": 1,
        "title": "Git e GitHub",
        "category": "programacao",
        "instructor": "Téo Calvo",
        "level": "Iniciante",
        "duration": "4h 45m",
        "date": "2025",
        "favorite": false,
        "poster": "https://img.youtube.com/vi/84FhNXNWoig/maxresdefault.jpg",
        "description": "Se você tem interesse pela área de tecnologia ou dados, Git será uma ferramenta bastante companheira. Esse material poderá te ajudar nessa tragetória.",
        "lessons": [
            {
                "title": "Instalação e primeiros conceitos",
                "duration": "30:35",
                "thumb": "https://img.youtube.com/vi/84FhNXNWoig/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/84FhNXNWoig?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲 Seja membro!\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nPrimeiros conceitos de Git!!\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Primeiros comandos",
                "duration": "52:18",
                "thumb": "https://img.youtube.com/vi/RZ0g18hstwQ/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/RZ0g18hstwQ?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nConheça os primeiros comandos do Git localmente.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Branches",
                "duration": "51:12",
                "thumb": "https://img.youtube.com/vi/pzjdEQOmsLA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/pzjdEQOmsLA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nComo lidar com diferentes Branches e mescla-las?!\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Resolvendo conflitos",
                "duration": "24:51",
                "thumb": "https://img.youtube.com/vi/IRmjluONHxU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/IRmjluONHxU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nO que acontece quando mexemos extamente na mesma linha de código que o amiguinho?\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Pull request",
                "duration": "44:23",
                "thumb": "https://img.youtube.com/vi/Y_fFZjzw-D4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Y_fFZjzw-D4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nCriando nosso primeiro projeto no GitHub e realizando Pull Requests\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Criando fork",
                "duration": "20:54",
                "thumb": "https://img.youtube.com/vi/vWtrTmjis2w/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/vWtrTmjis2w?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nBora aprender como contribuir em um projeto aberto?\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Integração VS Code",
                "duration": "15:41",
                "thumb": "https://img.youtube.com/vi/M-mBmYj7Jh4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/M-mBmYj7Jh4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nComo usar o Git com o Visual Studio Code?!\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Git Flow",
                "duration": "23:13",
                "thumb": "https://img.youtube.com/vi/l44uGe-sxgM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/l44uGe-sxgM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nComo ter mais clareza e controle sobre as branches e commits de nosso projeto?\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": ".gitkeep e .gitignore",
                "duration": "22:14",
                "thumb": "https://img.youtube.com/vi/spoUnf34R4A/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/spoUnf34R4A?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira a apresentação aqui: https://docs.google.com/presentation/d/1a2tlT1-EtM8m_8NPvrU6rGpzFXROl_5e/edit?usp=sharing&ouid=109225010112567180899&rtpof=true&sd=true\n\nComo lidar com arquivos que não são de texto? E pastas vazias?\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            }
        ]
    },
    {
        "id": 2,
        "title": "Python",
        "category": "programacao",
        "instructor": "Téo Calvo",
        "level": "Iniciante",
        "duration": "12h 26m",
        "date": "2025",
        "favorite": false,
        "poster": "https://img.youtube.com/vi/OeKzVjiiRm4/maxresdefault.jpg",
        "description": "A ideia principal deste curso é fornecer o conhecimento mínimo sobre lógica de programação, sintaxe da linguagem Python e suas principais estruturas de dados e controle de fluxo, como laços de repetição e operadores lógicos/condicionais.",
        "lessons": [
            {
                "title": "Conceitos de programação e instalação",
                "duration": "55:12",
                "thumb": "https://img.youtube.com/vi/OeKzVjiiRm4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/OeKzVjiiRm4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAprenda o que é programação e como instalar o Python com Anaconda e usar o Visual Studio Code.\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nFaça parte de nossa comunidade: https://comunidade.teomewhy.org\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Primeiros comandos",
                "duration": "35:03",
                "thumb": "https://img.youtube.com/vi/wp23DUYKQt4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/wp23DUYKQt4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAgora que fizemos nosso primeiro \"olá mundo\", vamos conhecer mais detalhes do print e algumas operações matemáticas!\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nFaça parte de nossa comunidade: https://comunidade.teomewhy.org\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Recebendo dados",
                "duration": "34:16",
                "thumb": "https://img.youtube.com/vi/_40Lzu_C_Ko/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/_40Lzu_C_Ko?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos receber informações de quem estiver usando o nosso programa?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nFaça parte de nossa comunidade: https://comunidade.teomewhy.org\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "if, elif e else",
                "duration": "52:38",
                "thumb": "https://img.youtube.com/vi/FV9Pzj3BIuU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/FV9Pzj3BIuU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos executar apenas algumas linhas de nosso código com base em dados e comparações lógicas?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nFaça parte de nossa comunidade: https://comunidade.teomewhy.org\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Laços de repetição",
                "duration": "1:11:45",
                "thumb": "https://img.youtube.com/vi/HcCH_xXwOcA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/HcCH_xXwOcA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo evitar trabalhod e corno?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nFaça parte de nossa comunidade: https://comunidade.teomewhy.org\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Listas",
                "duration": "1:16:50",
                "thumb": "https://img.youtube.com/vi/deWlTenrlv4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/deWlTenrlv4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo usamos listas em Python?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Dicionários e tuplas",
                "duration": "1:22:45",
                "thumb": "https://img.youtube.com/vi/EueiZ_TXe_c/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/EueiZ_TXe_c?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nBora entender como funcionam os pares de chave/valor?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Criando funções",
                "duration": "1:17:35",
                "thumb": "https://img.youtube.com/vi/JZlJ1otXBD8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/JZlJ1otXBD8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos criar novas funções no Python?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Módulos",
                "duration": "10:02",
                "thumb": "https://img.youtube.com/vi/7U_NG78HuA4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/7U_NG78HuA4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos usar funções que outras pessoas criaram? MÓDULOS!\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Lidando com arquivos",
                "duration": "43:34",
                "thumb": "https://img.youtube.com/vi/3h15kc10fCY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/3h15kc10fCY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos ler e escrever arquivos?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Loteria da Babilônia",
                "duration": "28:12",
                "thumb": "https://img.youtube.com/vi/lIczWRig7S8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/lIczWRig7S8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nFazendo um mini projeto completo com tudo que aprendemos durante o curso!\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Dados de API",
                "duration": "1:09:32",
                "thumb": "https://img.youtube.com/vi/iBsyZ0RQCqc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/iBsyZ0RQCqc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCom podemos consumir os dados de uma API? E como fazer uma interface para isso?\n\nApresentação: https://docs.google.com/presentation/d/1S_Khc_tTmMemiHO2lYm99x4Bv0XEB5wCFo0u_ppzQ2M/edit?usp=sharing\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Ambientes virtuais",
                "duration": "22:16",
                "thumb": "https://img.youtube.com/vi/Xa9SSu8qLHs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Xa9SSu8qLHs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nA importância de separar ambientes no Python\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Mais sobre listas",
                "duration": "17:47",
                "thumb": "https://img.youtube.com/vi/QE5_WPaflU0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/QE5_WPaflU0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nPráticas mais avançadas em Python\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Exercícios parte I",
                "duration": "19:11",
                "thumb": "https://img.youtube.com/vi/XMmbAlsiPXM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/XMmbAlsiPXM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nResolução dos exercícios.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Exercícios parte II",
                "duration": "32:32",
                "thumb": "https://img.youtube.com/vi/qND0UuYZ730/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/qND0UuYZ730?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nListas de exercícios sobre controle de fluxo com IF, ELSE e ELIF\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Exercícios parte III",
                "duration": "17:25",
                "thumb": "https://img.youtube.com/vi/rcbyyoNJ-mo/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/rcbyyoNJ-mo?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nListas de exercícios sobre controle de fluxo com Laço de Repetição.\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            }
        ]
    },
    {
        "id": 3,
        "title": "SQL",
        "category": "dados",
        "instructor": "Téo Calvo",
        "level": "Iniciante",
        "duration": "14h 8m",
        "date": "2025",
        "favorite": false,
        "poster": "https://img.youtube.com/vi/VmkJG8awKqM/maxresdefault.jpg",
        "description": "Curso de SQL completamente do zero até o avançado. Por aqui você vai aprender a sintaxe SQL e também conceitos importantes sobre banco de dados relacionais.",
        "lessons": [
            {
                "title": "Introdução",
                "duration": "38:34",
                "thumb": "https://img.youtube.com/vi/VmkJG8awKqM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/VmkJG8awKqM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nPrimeiro dia de SQL definindo nossas espectativas sobre o curso e trazendo um pouco sobre a visão da área de dados.\n\nNão tem volta! A partir do próximo vídeo vamos explorar mais sobre SQL, a linguagem dos dados.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Primeiros Conceitos",
                "duration": "27:00",
                "thumb": "https://img.youtube.com/vi/AYIEGnTtMsY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/AYIEGnTtMsY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nEntendemos os primeiros conceitos de Banco de Dados. Ou melhor, Sistema de Gerenciamento de Banco de Dados.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "O tal SQL",
                "duration": "10:25",
                "thumb": "https://img.youtube.com/vi/dXdo-KtGzRk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/dXdo-KtGzRk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nEstruturas e tipos.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "SETUP",
                "duration": "08:07",
                "thumb": "https://img.youtube.com/vi/nuOIjVCz2zs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/nuOIjVCz2zs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo baixar os dados, instalar o Visual Studio Code e habilitar a extensão necessária para trabalhar com os dados.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "OLÁ MUNDO!",
                "duration": "21:08",
                "thumb": "https://img.youtube.com/vi/uHMCwfyWwuE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/uHMCwfyWwuE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nNossa primeira query acabou de sair do forno!!\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Dúvidas",
                "duration": "10:10",
                "thumb": "https://img.youtube.com/vi/zkTIJBBIiwY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/zkTIJBBIiwY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nTirando dúvidas pós-primeiro dia de curso.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Revisão SELECT",
                "duration": "12:41",
                "thumb": "https://img.youtube.com/vi/00kRo-4BvOA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/00kRo-4BvOA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nBreve revisão do SELECT\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "FROM",
                "duration": "12:01",
                "thumb": "https://img.youtube.com/vi/ZvAXR06HC9Y/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ZvAXR06HC9Y?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nReforçando como selecionar dados a partir de tabelas. E como listar tabelas do banco de dados.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "WHERE",
                "duration": "43:44",
                "thumb": "https://img.youtube.com/vi/Cbl93-R89rw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Cbl93-R89rw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nFiltrando dados com WHERE\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Novas COLUNAS",
                "duration": "31:54",
                "thumb": "https://img.youtube.com/vi/-1Jyhq_1cXA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/-1Jyhq_1cXA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo criar novas colunas usando EXPRESSÕES e FUNÇÕES\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "EXERCÍCIOS 1",
                "duration": "25:39",
                "thumb": "https://img.youtube.com/vi/PpYNbpLlCVI/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/PpYNbpLlCVI?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nResolvendo Exercícios do Where\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "ORDER BY",
                "duration": "15:22",
                "thumb": "https://img.youtube.com/vi/AFdXBhhLsuk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/AFdXBhhLsuk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nOrdenando dados com ORDER BY\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "CASE WHEN",
                "duration": "22:48",
                "thumb": "https://img.youtube.com/vi/j_RgoKL1PgI/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/j_RgoKL1PgI?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriando novas colunas com condições lógicas no CASE WHEN\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "COUNT",
                "duration": "11:00",
                "thumb": "https://img.youtube.com/vi/YMKDvy7O7t8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/YMKDvy7O7t8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nContando linhas com agregações.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "DISTINCT",
                "duration": "19:58",
                "thumb": "https://img.youtube.com/vi/lxhbbrCZnsU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/lxhbbrCZnsU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSelecionando linhas distintas e contando quantidade de linhas distintas.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "ESTATÍSTICAS",
                "duration": "23:58",
                "thumb": "https://img.youtube.com/vi/Ds7RYPRhh-Y/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Ds7RYPRhh-Y?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCalculando estatísticas de diferentes colunas.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "GROUP BY",
                "duration": "20:33",
                "thumb": "https://img.youtube.com/vi/vyXP640E8vw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/vyXP640E8vw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAgrupando por características/valores em comum.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "HAVING",
                "duration": "06:08",
                "thumb": "https://img.youtube.com/vi/AKDAkZDXQu8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/AKDAkZDXQu8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriando novas colunas com condições lógicas no CASE WHEN\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "EXERCÍCIOS 2",
                "duration": "50:08",
                "thumb": "https://img.youtube.com/vi/TFt5Hs-L6F4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/TFt5Hs-L6F4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais exercícios para fixar bem os conceitos!\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "Cruzamento de Dados",
                "duration": "22:04",
                "thumb": "https://img.youtube.com/vi/G0zcV0OZJM0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/G0zcV0OZJM0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos cruzar dados entre tabelas? Ensinando de forma lúdica.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "JOINs",
                "duration": "46:05",
                "thumb": "https://img.youtube.com/vi/PwL4h66oPZs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/PwL4h66oPZs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nVamos para o código aprender como realizar JOINs no SQL.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "EXERCÍCIOS 3",
                "duration": "31:32",
                "thumb": "https://img.youtube.com/vi/oSYUkr_x83s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/oSYUkr_x83s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais exercícios para fixar bem os conceitos!\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "SubQueries",
                "duration": "25:42",
                "thumb": "https://img.youtube.com/vi/GMq_i5D2Jw4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/GMq_i5D2Jw4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nReutilizando queries!\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "CTEs",
                "duration": "33:48",
                "thumb": "https://img.youtube.com/vi/6kh8pQyz-jA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/6kh8pQyz-jA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nFatiando e separando consultas com CTE.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "EXERCÍCIOS 4",
                "duration": "35:52",
                "thumb": "https://img.youtube.com/vi/i3vsaRzvWKE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/i3vsaRzvWKE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nExercícios com CTEs.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "ENUMERANDO LINHAS",
                "duration": "27:31",
                "thumb": "https://img.youtube.com/vi/cwDfakRemVw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/cwDfakRemVw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nPrimeira Window Function.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "WINDOW FUNCTIONS",
                "duration": "27:30",
                "thumb": "https://img.youtube.com/vi/Zql3MJ26xsw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Zql3MJ26xsw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais funções para aplicar WINDOW FUNCTIONS.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "EXERCÍCIOS 5",
                "duration": "32:55",
                "thumb": "https://img.youtube.com/vi/U29Lp2c2ZCM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/U29Lp2c2ZCM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais funções para aplicar WINDOW FUNCTIONS.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "DDL e DML",
                "duration": "43:47",
                "thumb": "https://img.youtube.com/vi/52-TAulVmYU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/52-TAulVmYU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConsultas para criação, deleção, inserção e alteração de tabelas.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            },
            {
                "title": "PROJETO FINAL",
                "duration": "1:50:24",
                "thumb": "https://img.youtube.com/vi/kyxQGR9ubyA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/kyxQGR9ubyA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nProjeto juntando tudo o que aprendemos até aqui.\n\nApresentação: https://docs.google.com/presentation/d/1eDEYXim51tBJcIkkeJ_HZtQO6o45xxEQx0lsmbBcDS0/edit?usp=sharing\n\nLink para os dados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nDownload VSCode: https://code.visualstudio.com/\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/teomewhy\n⏩ Instagram: instagram.com/teomewhy"
            }
        ]
    },
    {
        "id": 4,
        "title": "Pandas",
        "category": "dados",
        "instructor": "Téo Calvo",
        "level": "Iniciante",
        "duration": "10h 42m",
        "date": "2025",
        "favorite": false,
        "poster": "https://img.youtube.com/vi/9Cw7iIjFlBc/maxresdefault.jpg",
        "description": "Pandas é uma biblioteca do ecossistema Python, uma das mais utilizadas e melhores documentadas para se trabalhar com processamento e análise de dados.",
        "lessons": [
            {
                "title": "Setup + Series",
                "duration": "39:20",
                "thumb": "https://img.youtube.com/vi/9Cw7iIjFlBc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/9Cw7iIjFlBc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://drive.google.com/drive/folders/1CE48U6L19XzVVr8Ku5s4bqNYRFxybejV?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "iloc e loc",
                "duration": "45:35",
                "thumb": "https://img.youtube.com/vi/mAR5V-22oA4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/mAR5V-22oA4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://drive.google.com/drive/folders/1CE48U6L19XzVVr8Ku5s4bqNYRFxybejV?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Importando dados",
                "duration": "27:31",
                "thumb": "https://img.youtube.com/vi/7E5Cr9lMdpU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/7E5Cr9lMdpU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Dataframes",
                "duration": "44:23",
                "thumb": "https://img.youtube.com/vi/bMEXh1K17eg/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/bMEXh1K17eg?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Filtros",
                "duration": "46:08",
                "thumb": "https://img.youtube.com/vi/GNX0Bvo40M0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/GNX0Bvo40M0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Filtros não são cópias",
                "duration": "13:20",
                "thumb": "https://img.youtube.com/vi/Tg3NVMbcgHs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Tg3NVMbcgHs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Novas colunas e ordenação",
                "duration": "38:58",
                "thumb": "https://img.youtube.com/vi/NluSWHRZPFY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/NluSWHRZPFY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "ASTYPE e REPLACE",
                "duration": "19:37",
                "thumb": "https://img.youtube.com/vi/fWy5cNTWTeM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/fWy5cNTWTeM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Dados Faltantes!",
                "duration": "25:43",
                "thumb": "https://img.youtube.com/vi/nN3MmJGDNxM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/nN3MmJGDNxM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "DUPLICATAS",
                "duration": "30:29",
                "thumb": "https://img.youtube.com/vi/USpeepeztTI/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/USpeepeztTI?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "APPLY",
                "duration": "59:53",
                "thumb": "https://img.youtube.com/vi/OyO7lzlG3r8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/OyO7lzlG3r8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "GROUP BY",
                "duration": "49:11",
                "thumb": "https://img.youtube.com/vi/VKclVgd7kZw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/VKclVgd7kZw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "MERGE",
                "duration": "54:10",
                "thumb": "https://img.youtube.com/vi/w5PLsNnUCTA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/w5PLsNnUCTA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "CONCAT",
                "duration": "35:26",
                "thumb": "https://img.youtube.com/vi/wOWCd-b8AuE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/wOWCd-b8AuE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nDados IPEA: https://drive.google.com/drive/folders/1tqeaNLDijTFVqn6Kl52v8rIIch5aS7-b?usp=sharing\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Conexão com Banco de Dados SQL",
                "duration": "45:37",
                "thumb": "https://img.youtube.com/vi/u_K93Ry04U4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/u_K93Ry04U4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Stack, Unstack e Pivot",
                "duration": "35:11",
                "thumb": "https://img.youtube.com/vi/YxfYe2NeFAI/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/YxfYe2NeFAI?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "EXPLODE",
                "duration": "31:52",
                "thumb": "https://img.youtube.com/vi/e3j9PTAjqAk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/e3j9PTAjqAk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nApresentação: https://docs.google.com/presentation/d/10_lCOieWozst3t2ldGaY78vxh4mOGkplHqXBQ7M3eDo/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/pandas-2025\n\nDados: https://www.kaggle.com/datasets/teocalvo/teomewhy-loyalty-system\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            }
        ]
    },
    {
        "id": 5,
        "title": "Estatística",
        "instructor": "Téo Calvo",
        "description": "Estatística é uma das principais disciplinas para a área de dados. Desde análise simples, mas tambem, toda base para avançarmos em aprendizado de máquina, se faz necessário o conhecimento de métodos e modelos estatísticos.",
        "category": "dados",
        "level": "Iniciante",
        "date": "2025",
        "poster": "https://img.youtube.com/vi/D0hlGcAmc94/maxresdefault.jpg",
        "duration": "12h 50m",
        "favorite": false,
        "lessons": [
            {
                "title": "População e Amostra",
                "duration": "58:38",
                "thumb": "https://img.youtube.com/vi/4CcgZXXIl7o/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/4CcgZXXIl7o?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Tipos de Variáveis",
                "duration": "21:06",
                "thumb": "https://img.youtube.com/vi/FPZBAp8QSRM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/FPZBAp8QSRM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Tabela de Frequência",
                "duration": "19:33",
                "thumb": "https://img.youtube.com/vi/qca5fOJ2TTg/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/qca5fOJ2TTg?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Tabela de Frequência na PRÁTICA",
                "duration": "48:05",
                "thumb": "https://img.youtube.com/vi/cVpO7V0fu_s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/cVpO7V0fu_s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Somatórios e Média",
                "duration": "39:38",
                "thumb": "https://img.youtube.com/vi/D0hlGcAmc94/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/D0hlGcAmc94?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Mediana e Quartis",
                "duration": "38:13",
                "thumb": "https://img.youtube.com/vi/sL5tbdc2rCE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/sL5tbdc2rCE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Resumo na Prática (PLANILHAS)",
                "duration": "25:22",
                "thumb": "https://img.youtube.com/vi/hgxLeea6Hr8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/hgxLeea6Hr8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Resumo na Prática (PYTHON)",
                "duration": "17:27",
                "thumb": "https://img.youtube.com/vi/9D_c_22lRL8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/9D_c_22lRL8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Resumo na Prática (SQL)",
                "duration": "23:26",
                "thumb": "https://img.youtube.com/vi/eTBXmQmyqMc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/eTBXmQmyqMc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Dispersão",
                "duration": "22:41",
                "thumb": "https://img.youtube.com/vi/0kdgO0E4Rg8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/0kdgO0E4Rg8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Dispersão (PLANILHAS)",
                "duration": "11:23",
                "thumb": "https://img.youtube.com/vi/BCAbwdkdfhM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/BCAbwdkdfhM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Medidas de Dispersão (PYTHON)",
                "duration": "10:55",
                "thumb": "https://img.youtube.com/vi/aZ7ufhnsblY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/aZ7ufhnsblY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Gráficos",
                "duration": "55:02",
                "thumb": "https://img.youtube.com/vi/BAhz7OgJyAQ/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/BAhz7OgJyAQ?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Gráficos (PLANILHAS)",
                "duration": "18:24",
                "thumb": "https://img.youtube.com/vi/ZmYG2dPJxfw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ZmYG2dPJxfw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Gráficos (PYTHON)",
                "duration": "27:54",
                "thumb": "https://img.youtube.com/vi/_PzfSLBn22k/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/_PzfSLBn22k?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Probabilidade",
                "duration": "1:28:58",
                "thumb": "https://img.youtube.com/vi/cZyp6Tq9V-0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/cZyp6Tq9V-0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Probabilidade (PLANILHAS)",
                "duration": "13:37",
                "thumb": "https://img.youtube.com/vi/P48vFrhhKf0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/P48vFrhhKf0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Distribuição Bernoulli",
                "duration": "55:27",
                "thumb": "https://img.youtube.com/vi/QoMwhXw5aD4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/QoMwhXw5aD4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Distribuição Normal",
                "duration": "24:41",
                "thumb": "https://img.youtube.com/vi/pbN-W7gV_kM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/pbN-W7gV_kM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Intervalo de Confiança",
                "duration": "59:34",
                "thumb": "https://img.youtube.com/vi/Xy2esjcmcdI/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Xy2esjcmcdI?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Intervalo de Confiança (PYTHON)",
                "duration": "15:50",
                "thumb": "https://img.youtube.com/vi/ueFCFsPHRRo/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ueFCFsPHRRo?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Teste de Hipótese",
                "duration": "1:15:02",
                "thumb": "https://img.youtube.com/vi/qrv5rFhrM4Q/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/qrv5rFhrM4Q?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMaterial em PPT: https://docs.google.com/presentation/d/1Zfwk5sxpyr98oQlz2GWd_kj8EHuDeRg4tcY7T00Gy3I/edit?usp=sharing\n\nDados: https://docs.google.com/spreadsheets/d/1lwlbNriQbpEwdwQ1FIhPYs0IosvJmtJLhU46LnJxczg/edit?usp=sharing\n\nRepositório: https://github.com/TeoMeWhy/estatistica-2025\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            }
        ]
    },
    {
        "id": 6,
        "title": "Machine Learning",
        "instructor": "Téo Calvo",
        "description": "O uso de técnicas voltadas à Aprendizado de Máquina tem sido cada dia mais comuns em diferentes mercados e indústricas. Dominar os principais conceitos te ajudará a alcançar não só objetivos da sua empresa, mas também, de crescimento profissional.",
        "category": "ia",
        "level": "Iniciante",
        "date": "2026",
        "poster": "https://img.youtube.com/vi/80B4Ze11qWw/maxresdefault.jpg",
        "duration": "13h 30m",
        "favorite": false,
        "lessons": [
            {
                "title": "Sobre o curso e dados",
                "duration": "39:25",
                "thumb": "https://img.youtube.com/vi/oz_rZ92Tmls/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/oz_rZ92Tmls?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nPrimeiro dia de ML pronto!!\n\nBora entender como nosso curso seguirá algumas motivações para se entrar na área de dados.\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Construindo Modelo",
                "duration": "30:12",
                "thumb": "https://img.youtube.com/vi/dPL3eZNjsMs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/dPL3eZNjsMs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nFizemos nosso primeiro algoritmo de Aprendizado de máquina na mão!!\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Prática no Python (Frutas)",
                "duration": "24:53",
                "thumb": "https://img.youtube.com/vi/80B4Ze11qWw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/80B4Ze11qWw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nImplementando nosso primeiro modelo de Machine learning usando Python com Scikit-learn.\n\nNão tem o Anaconda e Visual Studio Code configurados? Confira esse vídeo: https://youtu.be/OeKzVjiiRm4\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Prática no Python (Cerveja)",
                "duration": "19:03",
                "thumb": "https://img.youtube.com/vi/wc8o423bwi8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/wc8o423bwi8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriando uma árvore de decisão com Python usando dados de Cerveja.\n\nNão tem o Anaconda e Visual Studio Code configurados? Confira esse vídeo: https://youtu.be/OeKzVjiiRm4\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Case Star Wars",
                "duration": "21:59",
                "thumb": "https://img.youtube.com/vi/s8jFHHM679s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/s8jFHHM679s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriando uma árvore de decisão com Python usando dados de Cerveja.\n\nNão tem o Anaconda e Visual Studio Code configurados? Confira esse vídeo: https://youtu.be/OeKzVjiiRm4\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Ciclo Analítico",
                "duration": "14:36",
                "thumb": "https://img.youtube.com/vi/KIGKWjmWavU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/KIGKWjmWavU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo se da o ciclo analítico? O que é ABT?\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Regressão Linear",
                "duration": "31:45",
                "thumb": "https://img.youtube.com/vi/IZcDceAjFWk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/IZcDceAjFWk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMétodo de Regressão Linear com Mínimos Quadrados.\n\nLivro de Estatística Básica: https://amzn.to/4dWEsPr\n\nLivro de AI e Aprendizado de Máquina: https://amzn.to/448M51L\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Árvore de Decisão - Regressão",
                "duration": "14:59",
                "thumb": "https://img.youtube.com/vi/pPWxZpSkt1s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/pPWxZpSkt1s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nÁrvore de Decisão para predições em regressão.\n\nLivro de Estatística Básica: https://amzn.to/4dWEsPr\n\nLivro de AI e Aprendizado de Máquina: https://amzn.to/448M51L\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Prática no Python (Reg. Linear e Árvore)",
                "duration": "28:20",
                "thumb": "https://img.youtube.com/vi/baTTP48cOho/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/baTTP48cOho?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nTestando diferentes modelos para problema de classificação.\n\nNão tem o Anaconda e Visual Studio Code configurados? Confira esse vídeo: https://youtu.be/OeKzVjiiRm4\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Regressão Logística",
                "duration": "22:19",
                "thumb": "https://img.youtube.com/vi/Pk7cHs9H1OY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Pk7cHs9H1OY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nBora aprender a aplicar um modelo de regressão logística.\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Árvore de Decisão (Classificação)",
                "duration": "25:36",
                "thumb": "https://img.youtube.com/vi/4HwFrWAULkk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/4HwFrWAULkk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais alguns detalhes de como funciona a árvore de Decisão.\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Naive Bayes",
                "duration": "28:59",
                "thumb": "https://img.youtube.com/vi/ahJks3rmK34/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ahJks3rmK34?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUsando modelos probabilísticos para classificação com Naive Bayes\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Prática no Python (Classificação)",
                "duration": "22:37",
                "thumb": "https://img.youtube.com/vi/QhjyjH8CRKw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/QhjyjH8CRKw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAplicando os modelos de classificação que conhecemos ao longo do curso.\n\nNão tem o Anaconda e Visual Studio Code configurados? Confira esse vídeo: https://youtu.be/OeKzVjiiRm4\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Métricas de ajuste - Introdução",
                "duration": "28:04",
                "thumb": "https://img.youtube.com/vi/ImWgtWmP61s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ImWgtWmP61s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nTreinando modelo de Árvore em uma Dataset novo.\n\nImporte os dados com esse código:\n\n###############\nimport pandas as pd\n\nurl = \"https://docs.google.com/spreadsheets/d/1YQBQ3bu1TCmgrRch1gzW5O4Jgc8huzUSr7VUkxg0KIw/export?gid=283387421&format=csv\"\n\ndf = pd.read_csv(url)\ndf.head()\n###############\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Métricas de ajuste (Matriz de Confusão)",
                "duration": "1:04:49",
                "thumb": "https://img.youtube.com/vi/oB6vEx11vZU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/oB6vEx11vZU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nDetalhes de cada métrica de performance de ajuste.\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Prevendo a Felicidade",
                "duration": "33:19",
                "thumb": "https://img.youtube.com/vi/KjI3xyZEj-w/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/KjI3xyZEj-w?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriamos um aplicativo que prevê se a pessoa é feliz.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Sample",
                "duration": "52:23",
                "thumb": "https://img.youtube.com/vi/QMThkUWSEVM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/QMThkUWSEVM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nInício de um projeto real para predição de Churn, usando método SEMMA.\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nDados: https://www.kaggle.com/datasets/teocalvo/analytical-base-table-churn\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Explore",
                "duration": "35:59",
                "thumb": "https://img.youtube.com/vi/GdFvcj_m4VE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/GdFvcj_m4VE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nExplorando os dados de Churn\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nDados: https://www.kaggle.com/datasets/teocalvo/analytical-base-table-churn\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Modify",
                "duration": "57:31",
                "thumb": "https://img.youtube.com/vi/u23Ld3ji_nk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/u23Ld3ji_nk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos realizar modificações em nossos dados?\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nDados: https://www.kaggle.com/datasets/teocalvo/analytical-base-table-churn\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Modify (Python)",
                "duration": "27:33",
                "thumb": "https://img.youtube.com/vi/QbKjOfY_bpQ/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/QbKjOfY_bpQ?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos realizar modificações em nossos dados no Python?\n\nMaterial: https://docs.google.com/presentation/d/1VibD2o7cBu9NSj1MGDQncsbI8zg7475vqT4XGst6Wng/edit\n\nDados: https://www.kaggle.com/datasets/teocalvo/analytical-base-table-churn\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Pipeline",
                "duration": "32:54",
                "thumb": "https://img.youtube.com/vi/kPQAla_r8d0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/kPQAla_r8d0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nEntendendo como juntar diversos componentes para realizar um pipeline de ML.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Assess",
                "duration": "40:32",
                "thumb": "https://img.youtube.com/vi/jK5ljNa_Qrs/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/jK5ljNa_Qrs?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nChegamos no momento de comparar diferentes modelos. E vamos usar MLFlow para isso.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Tuning",
                "duration": "45:24",
                "thumb": "https://img.youtube.com/vi/lYXyYmSOZLM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/lYXyYmSOZLM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUtilizando Grid Search para otimizar os hiperparametros.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Projeto Churn - Novas predições",
                "duration": "44:50",
                "thumb": "https://img.youtube.com/vi/iWFBeR552Hc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/iWFBeR552Hc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nChegamos ao final!!\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Métricas Adicionais",
                "duration": "22:01",
                "thumb": "https://img.youtube.com/vi/LhXiEDrt418/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/LhXiEDrt418?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUsando métricas diferentes para avaliar nosso modelo.\n\nJá ouviu falar de Taxa de Captura da Variável Resposta? E de Lift?\nBora conhecer mais sobre essas métricas.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            }
        ]
    },
    {
        "id": 7,
        "title": "MLFlow",
        "instructor": "Téo Calvo",
        "description": "MLFlow é uma peça fundamental para se ganhar produtividade em projetos de Machine Learning e Inteligência Artificial.",
        "category": "ia",
        "level": "Iniciante",
        "date": "2025",
        "poster": "https://img.youtube.com/vi/W8bxk42C9UE/maxresdefault.jpg",
        "duration": "58m",
        "favorite": false,
        "lessons": [
            {
                "title": "O que é MLFLOW e como INSTALAR",
                "duration": "16:03",
                "thumb": "https://img.youtube.com/vi/W8bxk42C9UE/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/W8bxk42C9UE?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConfira o primeiro vídeo dessa série que te ajudará nos primeiro passos do MLFlow em projetos de Machine Learning.\n\nRepositório com os códigos: https://github.com/TeoMeWhy/curso-mflow\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Tracking de modelos com MLFlow",
                "duration": "23:46",
                "thumb": "https://img.youtube.com/vi/V-Zc_T6iuJc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/V-Zc_T6iuJc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAprenda a fazer registrar métricas dos seus treinamentos de modelos de machine learning com MLFlow\n\nRepositório com os códigos: https://github.com/TeoMeWhy/curso-mflow\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "REGISTRANDO e CONSUMINDO modelos do MLFLOW",
                "duration": "12:03",
                "thumb": "https://img.youtube.com/vi/K2MYiW5m5Ug/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/K2MYiW5m5Ug?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAprenda a como registrar seu modelo campeão e depois consumi-lo em uma aplicação.\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            },
            {
                "title": "Atualização AUTOMÁTICA do modelo com MLFLOW",
                "duration": "06:58",
                "thumb": "https://img.youtube.com/vi/KdnRZSH6Drk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/KdnRZSH6Drk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo obter de forma automática a nova versão do modelo registrado no MLFlow?\n\nCurtiu o conteúdo? Me apoie!\n💙 livepix.gg/teomewhy\n❤️ apoia.se/teomewhy\n💜 github.com/sponsors/TeoMeWhy\n\nMe acompanhe nas redes sociais:\n⏩ LinkedIn: linkedin.com/in/teocalvo\n⏩ Twitter: twitter.com/TeoCalvo\n⏩ Instagram: instagram.com/teo.calvo"
            }
        ]
    },
    {
        "id": 8,
        "title": "Linguagem Go",
        "instructor": "Téo Calvo",
        "description": "Curso de Go para iniciantes na linguagem com foco em sua sintaxe, exemplos e principais características da linguagem.",
        "category": "programacao",
        "level": "Iniciante",
        "date": "2025",
        "poster": "https://img.youtube.com/vi/LDuWS595vsU/maxresdefault.jpg",
        "duration": "12h 27m",
        "favorite": false,
        "lessons": [
            {
                "title": "Sobre o Curso",
                "duration": "24:17",
                "thumb": "https://img.youtube.com/vi/LDuWS595vsU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/LDuWS595vsU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCurso completo e gratuito da Linguagem Go. Uma introdução à sintaxe e principais características da linguagem.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Sobre o Go e Instalação",
                "duration": "07:43",
                "thumb": "https://img.youtube.com/vi/WM4WhVYNBPw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/WM4WhVYNBPw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCurso completo e gratuito da Linguagem Go. Uma introdução à sintaxe e principais características da linguagem.\n\nVamos instalar o Go!"
            },
            {
                "title": "Olá, Mundo!",
                "duration": "14:59",
                "thumb": "https://img.youtube.com/vi/EarYUT9N88U/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/EarYUT9N88U?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCurso completo e gratuito da Linguagem Go. Uma introdução à sintaxe e principais características da linguagem.\n\nNosso primeiro programa em Go!"
            },
            {
                "title": "Tipos Numéricos",
                "duration": "12:10",
                "thumb": "https://img.youtube.com/vi/aiN4-ow1-yU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/aiN4-ow1-yU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConhecendo os primeiros tipos básicos do Go!"
            },
            {
                "title": "Tipo String",
                "duration": "08:27",
                "thumb": "https://img.youtube.com/vi/2VAHVYi1Obk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/2VAHVYi1Obk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nTipo de string e como acessar caractere específico."
            },
            {
                "title": "Tipo Bool",
                "duration": "02:43",
                "thumb": "https://img.youtube.com/vi/mcyWxNAC3jw/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/mcyWxNAC3jw?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nTipos Booleanos, true e false com operações lógicas."
            },
            {
                "title": "Exercícios Bloco 01",
                "duration": "07:10",
                "thumb": "https://img.youtube.com/vi/8mB9GB2ss_c/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/8mB9GB2ss_c?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nBora fazer exercícios do que aprendemos até aqui!"
            },
            {
                "title": "Variáveis",
                "duration": "19:51",
                "thumb": "https://img.youtube.com/vi/D3XLpDVMRxk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/D3XLpDVMRxk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo declaramos e atribuímos valores às variáveis.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Recebendo Entradas",
                "duration": "05:41",
                "thumb": "https://img.youtube.com/vi/aqxwmkSuvVQ/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/aqxwmkSuvVQ?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo ler dados do usuário por meio da entrada padrão\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 02",
                "duration": "24:07",
                "thumb": "https://img.youtube.com/vi/M3dVw_IfXx4/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/M3dVw_IfXx4?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCurso completo e gratuito da Linguagem Go. Uma introdução à sintaxe e principais características da linguagem.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "IF e ELSE",
                "duration": "17:10",
                "thumb": "https://img.youtube.com/vi/zdVQQdujFYM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/zdVQQdujFYM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUtilizando condições lógicas para alterar o fluxo do programa.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Switch",
                "duration": "11:29",
                "thumb": "https://img.youtube.com/vi/DZNLckEvI5s/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/DZNLckEvI5s?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUtilizando o switch em alternativa ao IF e ELSE\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 03",
                "duration": "43:51",
                "thumb": "https://img.youtube.com/vi/lPdysvEl4Eg/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/lPdysvEl4Eg?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMais exercícios para a turma!\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Laços de Repetição",
                "duration": "24:15",
                "thumb": "https://img.youtube.com/vi/PjiWvbR3spg/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/PjiWvbR3spg?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nQuais são os tipos de laços de repetição que existem em Go?\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 04",
                "duration": "24:19",
                "thumb": "https://img.youtube.com/vi/f02dMZKm09w/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/f02dMZKm09w?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSolução de exercícios do bloco 04, sobre laços de repetição.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Arrays",
                "duration": "18:46",
                "thumb": "https://img.youtube.com/vi/skRjOj8lEhc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/skRjOj8lEhc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nLidando com variáveis que podem armazenar mais de um único valor.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Fatias",
                "duration": "16:07",
                "thumb": "https://img.youtube.com/vi/hOpB47oUZPM/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/hOpB47oUZPM?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nConstruindo objetos com tamanho dinâmico.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 05",
                "duration": "17:46",
                "thumb": "https://img.youtube.com/vi/8lUe7_Bz3lc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/8lUe7_Bz3lc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSolução de exercícios do bloco 05, sobre arrays e fatias\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Mapas",
                "duration": "26:14",
                "thumb": "https://img.youtube.com/vi/fXVtnJphAXk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/fXVtnJphAXk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nCriando mapas (pares de chave-valor)\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 06",
                "duration": "14:57",
                "thumb": "https://img.youtube.com/vi/qHqD085K39o/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/qHqD085K39o?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSolução de exercícios do bloco 06, sobre mapas\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Funções",
                "duration": "33:58",
                "thumb": "https://img.youtube.com/vi/9jwLK5R_xgU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/9jwLK5R_xgU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo declaramos funções em Go e suas particularidades\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "defer, panic, recover",
                "duration": "16:28",
                "thumb": "https://img.youtube.com/vi/8uEyCO0Ydyk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/8uEyCO0Ydyk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nAinda sobre funções.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Ponteiros",
                "duration": "13:22",
                "thumb": "https://img.youtube.com/vi/L4Mg4RE2bo8/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/L4Mg4RE2bo8?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo e porque utilizamos ponteiros.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios Bloco 07",
                "duration": "23:08",
                "thumb": "https://img.youtube.com/vi/E_nguMPoadc/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/E_nguMPoadc?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nExercícios para fixar sobre funções e ponteiros.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Criação de Tipos",
                "duration": "18:40",
                "thumb": "https://img.youtube.com/vi/Ojx4-8Ckvxk/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Ojx4-8Ckvxk?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSabia que podemos criar tipos do nosso interesse no Go?\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Structs",
                "duration": "27:03",
                "thumb": "https://img.youtube.com/vi/SFNYr3dT16o/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/SFNYr3dT16o?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos criar tipos quem contém atributos e métodos? Famosas Structs!\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Tipos Incluídos",
                "duration": "14:14",
                "thumb": "https://img.youtube.com/vi/_gh_rDJViUU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/_gh_rDJViUU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nUtilizando objetos para compor a estrutura de um novo objeto, tendo acesso direto à suas propriedades, atributos e métodos.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Interfaces",
                "duration": "38:06",
                "thumb": "https://img.youtube.com/vi/rck0DOd4Nc0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/rck0DOd4Nc0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nO que são interfaces e como utilizá-las?\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "GoRoutines",
                "duration": "17:19",
                "thumb": "https://img.youtube.com/vi/Xuiq5Qr4PeA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/Xuiq5Qr4PeA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nPrimeira Go Routine criada!\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Centenas de Goroutines",
                "duration": "09:53",
                "thumb": "https://img.youtube.com/vi/DW_O80zhMB0/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/DW_O80zhMB0?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nMúltiplas Goroutines criadas! Centenas!\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Canais",
                "duration": "10:19",
                "thumb": "https://img.youtube.com/vi/sWT3T5IXMoA/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/sWT3T5IXMoA?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo fazer as Goroutines se comunicarem ere si?\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "SELECT",
                "duration": "15:34",
                "thumb": "https://img.youtube.com/vi/ZX4QksTUM3A/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/ZX4QksTUM3A?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nSelecionando canais e lançando timeout!\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Canais com Buffer",
                "duration": "24:27",
                "thumb": "https://img.youtube.com/vi/N_WEcmNk15w/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/N_WEcmNk15w?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nComo podemos usar buffer em canais e liberar que as Goroutines escrevam no canal sem aguardarem liberação?\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Desafio FiGourinhas",
                "duration": "41:14",
                "thumb": "https://img.youtube.com/vi/6JWBNYbriwU/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/6JWBNYbriwU?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nDesafio para preencher albuns de figurinhas.\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            },
            {
                "title": "Exercícios para casa",
                "duration": "1:42:10",
                "thumb": "https://img.youtube.com/vi/V87PTX2r_eY/hqdefault.jpg",
                "video": "https://www.youtube.com/embed/V87PTX2r_eY?rel=0",
                "description": "🎲 Se inscreva no canal!! 🎲\n\nResolução de todos os exercícios propostos nos slides!\n\nApresentação: https://docs.google.com/presentation/d/1A853kcKhvdhTrXK72xlufd5-wSVjg743HO0T1cuuvuc/edit?usp=sharing\n\nRepositório de código: https://github.com/TeoMeWhy/curso-go-ds"
            }
        ]
    }
];
