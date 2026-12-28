/* ============================================================================
   NUMAMTS - BANCO DE DADOS CURRICULAR & GERADORES PROCEDURAIS (database.js)
   v1.0.0 • EQUIVALÊNCIA DE ESTÍMULOS (SIDMAN) • PRÉ-MATEMÁTICA & MATEMÁTICA
   6 EIXOS FUNCIONAIS • MÓDULOS M0–M7 • MOTOR EXPANSIVO (NÍVEIS A–D)
   ============================================================================ */

/* ============================================================================
   1. EIXOS FUNCIONAIS, ROTAS DE ENTRADA E CRITÉRIOS PADRÃO
   ============================================================================ */
const FUNCTIONAL_AXES = [
    { id: 'EIXO_FUNDACAO',   num: 1, shortTitle: 'Fundação',   title: 'Fundação Perceptual & Pré-Quantitativa' },
    { id: 'EIXO_NUMEROS',    num: 2, shortTitle: 'Números',    title: 'Conceito de Número (1–10 • Sidman)' },
    { id: 'EIXO_DECIMAL',    num: 3, shortTitle: 'Decimal',    title: 'Base Decimal (11–100) & Ordem' },
    { id: 'EIXO_OPERACOES',  num: 4, shortTitle: 'Operações',  title: 'Padrões, Pré-Álgebra & Operações' },
    { id: 'EIXO_GEOMETRIA',  num: 5, shortTitle: 'Espaço',     title: 'Geometria, Medidas, Tempo & Real' },
    { id: 'EIXO_ALGORITMOS', num: 6, shortTitle: 'Algoritmos', title: 'Pré-Algoritmos, Grafia & Oficina' }
];

const ENTRY_ROUTES = {
    BASE_PERCEPTUAL: {
        id: 'BASE_PERCEPTUAL',
        shortTitle: 'Base Perceptual (4+)',
        desc: 'Inicia em identidade visual, atributos, pré-quantitativos e correspondência 1:1.',
        defaultUnlocked: ['M0_1', 'M0_2', 'M0_3', 'M0_4', 'M5_1'],
        defaultQueue: ['M0_1', 'M0_2', 'M0_3', 'M0_4']
    },
    CONCEITO_NUMERO: {
        id: 'CONCEITO_NUMERO',
        shortTitle: 'Conceito de Número',
        desc: 'Inicia direto na rede de Sidman (1–5) em paralelo a padrões e formas.',
        defaultUnlocked: ['M0_1', 'M0_2', 'M0_3', 'M0_4', 'M1_1', 'M1_2', 'M1_3', 'M3_1', 'M5_2'],
        defaultQueue: ['M1_1', 'M1_2', 'M1_3', 'M1_4']
    }
};

/* ============================================================================
   2. MOTOR DE CURRÍCULO EXPANSIVO (NÍVEIS A, B, C, D)
   ============================================================================ */
const EXPANSION_LEVELS = {
    A: {
        id: 'A',
        label: 'Nível A • Instalação Analítica',
        desc: 'Treino isolado por relação (B-B → A-B/A-C → C-C* → 1:1 → Sonda em Extinção).',
        defaultCrit: 90,
        defaultConsecDays: 3,
        extinctionMinAcc: 89
    },
    B: {
        id: 'B',
        label: 'Nível B • Expansão por Exclusão',
        desc: 'Mistura estímulos dominados com 1–2 novos por bloco (acerto sem erro por exclusão).',
        defaultCrit: 90,
        defaultConsecDays: 2,
        extinctionMinAcc: 89
    },
    C: {
        id: 'C',
        label: 'Nível C • Compressão Multi-Relacional',
        desc: 'Combina áudio, numeral, conjunto variado e decomposição (10+x) no mesmo bloco.',
        defaultCrit: 90,
        defaultConsecDays: 2,
        extinctionMinAcc: 89
    },
    D: {
        id: 'D',
        label: 'Nível D • Expansão Recombinativa',
        desc: 'Ensina dezenas-âncora e valida combinações inéditas via CRMTS recombinativo.',
        defaultCrit: 90,
        defaultConsecDays: 2,
        extinctionMinAcc: 90
    }
};

/* ============================================================================
   3. CATÁLOGO DE MÓDULOS (M0 A M7 — 20 COMPETÊNCIAS + 6 EIXOS PRÉ-MATEMÁTICA)
   LAYOUTS: L1 (MTS) | L2 (Multi-MTS) | L3 (Composto BC→C) | L4 (Coleta/Partilha)
            L5 (CRMTS) | L6 (Reta/Grade) | L7 (Lousa Traçado) | L8 (DTT/STT)
   ============================================================================ */
const NUMA_MODULES = [
    /* ---------- EIXO 1: MÓDULO 0 — FUNDAÇÃO PERCEPTUAL & PRÉ-QUANTITATIVA ---------- */
    {
        id: 'M0_1', code: 'M0.1', axis: 'EIXO_FUNDACAO', sectionGroup: 'Base Embrionária (Bloco I)',
        title: 'Identidade 2D e Distratores',
        desc: 'Emparelhamento visual por identidade de objetos/figuras com distratores similares.',
        engine: 'L1_L2_IDENTITY', layouts: ['L1', 'L2'], expansion: 'A',
        prereqs: [], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { poolSize: 10, similarDistractors: true }
    },
    {
        id: 'M0_2', code: 'M0.2', axis: 'EIXO_FUNDACAO', sectionGroup: 'Base Embrionária (Bloco I)',
        title: 'Atributos e Classificação',
        desc: 'Discriminar cor, forma, tamanho e agrupar por 1, 2 ou 3 atributos simultâneos.',
        engine: 'L1_L4_ATTRIBUTES', layouts: ['L1', 'L4'], expansion: 'A',
        prereqs: ['M0_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { attributes: ['cor', 'forma', 'tamanho'] }
    },
    {
        id: 'M0_3', code: 'M0.3', axis: 'EIXO_FUNDACAO', sectionGroup: 'Base Embrionária (Bloco I)',
        title: 'Conceitos Pré-Quantitativos',
        desc: 'Um, alguns, todos, poucos, muitos, mais/menos, cheio/vazio (incluindo tamanhos desiguais).',
        engine: 'L1_L4_PREQUANT', layouts: ['L1', 'L4'], expansion: 'A',
        prereqs: ['M0_1'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { concepts: ['UM', 'ALGUNS', 'TODOS', 'POUCOS', 'MUITOS', 'MAIS', 'MENOS', 'CHEIO', 'VAZIO'] }
    },
    {
        id: 'M0_4', code: 'M0.4', axis: 'EIXO_FUNDACAO', sectionGroup: 'Base Embrionária (Bloco I)',
        title: 'Correspondência Motora 1:1',
        desc: 'Pareamento físico um-para-um (1 item por espaço/par) sem nomes de números (3 a 10).',
        engine: 'L4_ONE_TO_ONE', layouts: ['L4'], expansion: 'A',
        prereqs: ['M0_1'], crit: 100, consecDays: 2, isExtinctionTest: false,
        config: { minSlots: 3, maxSlots: 10 }
    },

    /* ---------- EIXO 2: MÓDULO 1 — NÚCLEO DO CONCEITO DE NÚMERO (SIDMAN 1–10) ---------- */
    {
        id: 'M1_1', code: 'M1.1', axis: 'EIXO_NUMEROS', sectionGroup: 'Pré-Requisitos da Contagem (Bloco II)',
        title: 'Cadeia Verbal & Identidade (B–B)',
        desc: 'Recitação 1–5 / 1–10, identidade de numerais com fontes variadas e conceito de Zero (0).',
        engine: 'L8_L1_L2_NUM_ID', layouts: ['L8', 'L1', 'L2'], expansion: 'A',
        prereqs: ['M0_4'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { ranges: [[1, 5], [0, 10]] }
    },
    {
        id: 'M1_2', code: 'M1.2', axis: 'EIXO_NUMEROS', sectionGroup: 'Pré-Requisitos da Contagem (Bloco II)',
        title: 'Contagem 1:1 e Cardinalidade',
        desc: 'Tocar 1:1, responder "Quantos tem?" e produzir conjunto exato a partir de pilha maior.',
        engine: 'L4_CARDINALITY', layouts: ['L4', 'L1'], expansion: 'A',
        prereqs: ['M1_1'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { ranges: [[1, 3], [1, 5], [1, 10]] }
    },
    {
        id: 'M1_3', code: 'M1.3', axis: 'EIXO_NUMEROS', sectionGroup: 'Linha de Base MTS (Bloco III)',
        title: 'Linha de Base Auditivo-Visual (A–B / A–C)',
        desc: 'Número ditado → numeral (A–B) e ditado → conjunto (A–C), com composto BC→C e exclusão 6–10.',
        engine: 'L1_L3_BASELINE_AB_AC', layouts: ['L1', 'L3'], expansion: 'A',
        prereqs: ['M1_2'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { rangeA: [1, 5], rangeB: [6, 10], includeZero: true }
    },
    {
        id: 'M1_4', code: 'M1.4', axis: 'EIXO_NUMEROS', sectionGroup: 'Linha de Base MTS (Bloco III)',
        title: 'Abstração de Numerosidade (C–C*)',
        desc: 'Parear conjuntos de mesma quantidade variando espaço (Ca), itens (Cb), tamanho (Cc), forma (Cd) e tudo (Ce).',
        engine: 'L1_L2_ABSTRACTION_CC', layouts: ['L1', 'L2'], expansion: 'A',
        prereqs: ['M1_3'], crit: 90, consecDays: 2, isExtinctionTest: false,
        config: { variants: ['Ca', 'Cb', 'Cc', 'Cd', 'Ce'], range: [1, 10] }
    },
    {
        id: 'M1_5', code: 'M1.5', axis: 'EIXO_NUMEROS', sectionGroup: 'Linha de Base MTS (Bloco III)',
        title: 'Nomeação / Tato (B–D e C–D)',
        desc: 'Tato independente de numerais fora de ordem e de conjuntos variados (fluência < 3s).',
        engine: 'L8_TACT_BD_CD', layouts: ['L8'], expansion: 'B',
        prereqs: ['M1_4'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { range: [0, 10], latencyTargetSec: 3 }
    },
    {
        id: 'M1_6', code: 'M1.6', axis: 'EIXO_NUMEROS', sectionGroup: 'Testes de Emergência (Bloco IV • Extinção)',
        title: 'Sonda de Equivalência (B–C / C–B)',
        desc: 'Testes em extinção (sem feedback): Reflexividade, Simetria e Transitividade B–C / C–B + Dominó Misto.',
        engine: 'L2_L5_SIDMAN_PROBE', layouts: ['L2', 'L5'], expansion: 'B',
        prereqs: ['M1_5'], crit: 90, consecDays: 1, isExtinctionTest: true,
        config: { range: [0, 10], minEmpiricalAcc: 89 }
    },

    /* ---------- EIXO 3: MÓDULO 2 — EXPANSÃO NUMÉRICA & BASE DECIMAL (11–100) ---------- */
    {
        id: 'M2_1', code: 'M2.1', axis: 'EIXO_DECIMAL', sectionGroup: 'Expansão & Valor Posicional',
        title: 'Equivalência Comprimida (11 a 20)',
        desc: 'Ciclo comprimido Multi-MTS combinando áudio, numeral, conjunto e decomposição 10+x.',
        engine: 'L2_L5_COMPRESSED_11_20', layouts: ['L2', 'L5'], expansion: 'C',
        prereqs: ['M1_6'], crit: 90, consecDays: 2, isExtinctionTest: false,
        config: { range: [11, 20] }
    },
    {
        id: 'M2_2', code: 'M2.2', axis: 'EIXO_DECIMAL', sectionGroup: 'Expansão & Valor Posicional',
        title: 'Fábrica de Dezenas (Base 10)',
        desc: 'Agrupar exatamente 10 unidades na bandeja formando 1 barra de dezena + unidades soltas (11 a 29).',
        engine: 'L4_BASE10_FACTORY', layouts: ['L4'], expansion: 'C',
        prereqs: ['M2_1'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { range: [11, 29] }
    },
    {
        id: 'M2_3', code: 'M2.3', axis: 'EIXO_DECIMAL', sectionGroup: 'Expansão & Valor Posicional',
        title: 'Recombinação Decimal (21 a 100)',
        desc: 'CRMTS recombinativo com dezenas-âncora (20..90) + unidades em slots [D][U].',
        engine: 'L5_DECIMAL_RECOMB', layouts: ['L5'], expansion: 'D',
        prereqs: ['M2_2'], crit: 90, consecDays: 2, isExtinctionTest: false,
        config: { range: [21, 99] }
    },
    {
        id: 'M2_4', code: 'M2.4', axis: 'EIXO_DECIMAL', sectionGroup: 'Ordem, Reta & Controle Contextual',
        title: 'Reta Numérica, Regressiva & Ordinais',
        desc: 'Ordem crescente/decrescente, contar a partir de âncora, antecessor/sucessor e ordinais (1º, 2º, 3º).',
        engine: 'L6_NUMBER_LINE', layouts: ['L6', 'L1'], expansion: 'C',
        prereqs: ['M1_6'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { includeOrdinal: true, includeBackward: true }
    },

    /* ---------- EIXO 4: MÓDULOS 3 & 4 — PADRÕES, PRÉ-ÁLGEBRA & OPERAÇÕES ---------- */
    {
        id: 'M3_1', code: 'M3.1', axis: 'EIXO_OPERACOES', sectionGroup: 'Padrões & Pré-Álgebra (Módulo 3)',
        title: 'Extensão e Cópia de Padrões',
        desc: 'Completar e estender sequências ABAB, AABB, ABC e padrões numéricos simples.',
        engine: 'L5_PATTERN_EXTEND', layouts: ['L5'], expansion: 'A',
        prereqs: ['M0_2'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { patterns: ['ABAB', 'AABB', 'ABC', 'AAB'] }
    },
    {
        id: 'M3_2', code: 'M3.2', axis: 'EIXO_OPERACOES', sectionGroup: 'Padrões & Pré-Álgebra (Módulo 3)',
        title: 'Lacuna Interna & O Intruso',
        desc: 'Restaurar elemento faltante em sequência lógica/numérica e identificar o 1 intruso entre 4.',
        engine: 'L5_L1_GAP_INTRUDER', layouts: ['L5', 'L1'], expansion: 'B',
        prereqs: ['M3_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M3_3', code: 'M3.3', axis: 'EIXO_OPERACOES', sectionGroup: 'Padrões & Pré-Álgebra (Módulo 3)',
        title: 'Regra Condicional ("Se... Então...")',
        desc: 'Contingência de 5 termos: alternar soma/subtração conforme pista contextual (cor/sinal).',
        engine: 'L1_L5_CONDITIONAL_RULE', layouts: ['L1', 'L5'], expansion: 'C',
        prereqs: ['M3_2', 'M4_2'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M4_1', code: 'M4.1', axis: 'EIXO_OPERACOES', sectionGroup: 'Operações Aritméticas (Módulo 4)',
        title: 'Composição e Decomposição (Parte-Todo)',
        desc: 'Repartir o total (2 a 10) em pares complementares mantendo o todo constante.',
        engine: 'L4_PART_WHOLE', layouts: ['L4'], expansion: 'B',
        prereqs: ['M1_6'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { range: [2, 10] }
    },
    {
        id: 'M4_2', code: 'M4.2', axis: 'EIXO_OPERACOES', sectionGroup: 'Operações Aritméticas (Módulo 4)',
        title: 'Adição Concreta & Contar a Partir De',
        desc: 'Juntar conjuntos (L4), pular na reta a partir do maior (L6) e montar sentença (L5).',
        engine: 'L4_L6_L5_ADDITION', layouts: ['L4', 'L6', 'L5'], expansion: 'B',
        prereqs: ['M4_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { maxSum: 20 }
    },
    {
        id: 'M4_3', code: 'M4.3', axis: 'EIXO_OPERACOES', sectionGroup: 'Operações Aritméticas (Módulo 4)',
        title: 'Subtração (Retirar e Comparar)',
        desc: 'Remover quantidade indicada ou comparar diferença 1:1 entre duas fileiras.',
        engine: 'L4_L6_SUBTRACTION', layouts: ['L4', 'L6'], expansion: 'B',
        prereqs: ['M4_2'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { maxMinuend: 20 }
    },
    {
        id: 'M4_4', code: 'M4.4', axis: 'EIXO_OPERACOES', sectionGroup: 'Operações Aritméticas (Módulo 4)',
        title: 'Balança de Equivalência (+, -, =)',
        desc: 'Equilibrar quantidades nos dois pratos da balança, incluindo 5 = 2 + 3 e 2 + 3 = 4 + 1.',
        engine: 'L4_L5_BALANCE_EQ', layouts: ['L4', 'L5'], expansion: 'C',
        prereqs: ['M4_3'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M4_5', code: 'M4.5', axis: 'EIXO_OPERACOES', sectionGroup: 'Operações Aritméticas (Módulo 4)',
        title: 'Partilha Equitativa & Grupos Iguais',
        desc: 'Distribuir 1:1 em rodadas (pré-divisão) e formar grupos iguais (pré-multiplicação até 12/30).',
        engine: 'L4_EQUAL_SHARING', layouts: ['L4'], expansion: 'C',
        prereqs: ['M4_3'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { maxTotal: 12 }
    },

    /* ---------- EIXO 5: MÓDULOS 5 & 6 — GEOMETRIA, MEDIDAS, TEMPO & REAL ---------- */
    {
        id: 'M5_1', code: 'M5.1', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Espaço & Geometria (Módulo 5)',
        title: 'Relações Espaciais & Lateralidade',
        desc: 'Em cima, embaixo, dentro, fora, entre, frente, atrás, perto, longe, esquerda e direita.',
        engine: 'L1_L4_SPACE', layouts: ['L1', 'L4'], expansion: 'A',
        prereqs: ['M0_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M5_2', code: 'M5.2', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Espaço & Geometria (Módulo 5)',
        title: 'Formas 2D, Sólidos 3D & Atributos',
        desc: 'Círculo, quadrado, triângulo, retângulo, esfera, cubo, cilindro, cone (rotações, lados e vértices).',
        engine: 'L1_L2_SHAPES', layouts: ['L1', 'L2'], expansion: 'A',
        prereqs: ['M0_2'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M5_3', code: 'M5.3', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Espaço & Geometria (Módulo 5)',
        title: 'Traçado & Composição Espacial',
        desc: 'Traçar formas geométricas com guia decrescente (L7) e compor figuras com 2–4 peças (Tangram).',
        engine: 'L7_L4_GEO_COMPOSE', layouts: ['L7', 'L4'], expansion: 'B',
        prereqs: ['M5_2'], crit: 100, consecDays: 2, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M6_1', code: 'M6.1', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Medidas, Tempo & Real (Módulo 6)',
        title: 'Medidas, Seriação & Régua',
        desc: '8 pares de grandezas, seriação de 4–5 barras por altura/comprimento e medição alinhada no 0.',
        engine: 'L1_L5_MEASURES', layouts: ['L1', 'L5'], expansion: 'B',
        prereqs: ['M0_3'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M6_2', code: 'M6.2', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Medidas, Tempo & Real (Módulo 6)',
        title: 'Sequência Temporal & Rotina',
        desc: 'Ordenar 3–4 cenas (antes/durante/depois), manhã/tarde/noite, ontem/hoje/amanhã e horas exatas.',
        engine: 'L5_L1_TIME', layouts: ['L5', 'L1'], expansion: 'B',
        prereqs: ['M3_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    },
    {
        id: 'M6_3', code: 'M6.3', axis: 'EIXO_GEOMETRIA', sectionGroup: 'Medidas, Tempo & Real (Módulo 6)',
        title: 'Trilha Monetária (Real — R$)',
        desc: 'Equivalência de moedas/cédulas (R$ 1, 2, 5, 10, 20) e Lojinha de pagamento exato.',
        engine: 'L1_L4_L5_MONEY_BRL', layouts: ['L1', 'L4', 'L5'], expansion: 'C',
        prereqs: ['M2_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { denominations: [1, 2, 5, 10, 20] }
    },

    /* ---------- EIXO 6: MÓDULO 7 — PRÉ-ALGORITMOS, GRAFIA & OFICINA ---------- */
    {
        id: 'M7_1', code: 'M7.1', axis: 'EIXO_ALGORITMOS', sectionGroup: 'Pré-Algoritmos (Módulo 7)',
        title: 'Grafia de Algarismos (0 a 9)',
        desc: 'Traçado guiado com seta direcional, esmaecimento do pontilhado e checagem anti-espelhamento.',
        engine: 'L7_DIGIT_TRACE', layouts: ['L7'], expansion: 'B',
        prereqs: ['M1_1'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: { digits: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] }
    },
    {
        id: 'M7_2', code: 'M7.2', axis: 'EIXO_ALGORITMOS', sectionGroup: 'Pré-Algoritmos (Módulo 7)',
        title: 'Armar Contas na Grade (D / U)',
        desc: 'Alinhar verticalmente Dezena sob Dezena e Unidade sob Unidade (com e sem reserva).',
        engine: 'L6_GRID_ALGORITHM', layouts: ['L6'], expansion: 'D',
        prereqs: ['M2_2', 'M4_2'], crit: 100, consecDays: 3, isExtinctionTest: false,
        config: { withCarry: true }
    },
    {
        id: 'M7_3', code: 'M7.3', axis: 'EIXO_ALGORITMOS', sectionGroup: 'Pré-Algoritmos (Módulo 7)',
        title: 'Cadeia Completa & Autocorreção',
        desc: 'Executar cadeia de cálculo sob um único SD e identificar/corrigir erros propositais.',
        engine: 'L6_L5_SELF_CHECK', layouts: ['L6', 'L5'], expansion: 'D',
        prereqs: ['M7_2'], crit: 90, consecDays: 3, isExtinctionTest: false,
        config: {}
    }
];

/* ============================================================================
   4. ITENS CONCRETOS PARA CONTAGEM, FORMAS 2D/3D, MEDIDAS E REAL BRASILEIRO
   ============================================================================ */
const NUMA_NUMBER_WORDS = {
    0: 'ZERO', 1: 'UM', 2: 'DOIS', 3: 'TRÊS', 4: 'QUATRO', 5: 'CINCO',
    6: 'SEIS', 7: 'SETE', 8: 'OITO', 9: 'NOVE', 10: 'DEZ',
    11: 'ONZE', 12: 'DOZE', 13: 'TREZE', 14: 'CATORZE', 15: 'QUINZE',
    16: 'DEZESSEIS', 17: 'DEZESSETE', 18: 'DEZOITO', 19: 'DEZENOVE', 20: 'VINTE',
    30: 'TRINTA', 40: 'QUARENTA', 50: 'CINQUENTA', 60: 'SESSENTA',
    70: 'SETENTA', 80: 'OITENTA', 90: 'NOVENTA', 100: 'CEM'
};

const NUMA_COUNTING_ITEMS = [
    { id: 'bola',    label: 'BOLA',    img: './assets/img/palavras/bola.webp',    color: '#EF4444' },
    { id: 'maca',    label: 'MAÇÃ',    img: './assets/img/palavras/maca.webp',    color: '#DC2626' },
    { id: 'carro',   label: 'CARRO',   img: './assets/img/palavras/carro.webp',   color: '#2563EB' },
    { id: 'gato',    label: 'GATO',    img: './assets/img/palavras/gato.webp',    color: '#F59E0B' },
    { id: 'pato',    label: 'PATO',    img: './assets/img/palavras/pato.webp',    color: '#EAB308' },
    { id: 'dado',    label: 'DADO',    img: './assets/img/palavras/dado.webp',    color: '#0EA5E9' },
    { id: 'bolo',    label: 'BOLO',    img: './assets/img/palavras/bolo.webp',    color: '#EC4899' },
    { id: 'copo',    label: 'COPO',    img: './assets/img/palavras/copo.webp',    color: '#06B6D4' },
    { id: 'flor',    label: 'FLOR',    img: './assets/img/palavras/flor.webp',    color: '#A855F7' },
    { id: 'peixe',   label: 'PEIXE',   img: './assets/img/palavras/peixe.webp',   color: '#14B8A6' },
    { id: 'banana',  label: 'BANANA',  img: './assets/img/palavras/banana.webp',  color: '#FACC15' },
    { id: 'lapis',   label: 'LÁPIS',   img: './assets/img/palavras/lapis.webp',   color: '#F97316' },
    { id: 'chave',   label: 'CHAVE',   img: './assets/img/palavras/chave.webp',   color: '#64748B' },
    { id: 'sapo',    label: 'SAPO',    img: './assets/img/palavras/sapo.webp',    color: '#22C55E' },
    { id: 'ovo',     label: 'OVO',     img: './assets/img/palavras/ovo.webp',     color: '#D97706' },
    { id: 'aviao',   label: 'AVIÃO',   img: './assets/img/palavras/aviao.webp',   color: '#3B82F6' }
];

const NUMA_COLORS = [
    { id: 'VERMELHO', hex: '#EF4444' },
    { id: 'AZUL',     hex: '#2563EB' },
    { id: 'AMARELO',  hex: '#EAB308' },
    { id: 'VERDE',    hex: '#22C55E' },
    { id: 'ROXO',     hex: '#9333EA' }
];

const NUMA_SHAPES_2D = [
    { id: 'CIRCULO',   label: 'CÍRCULO',   sides: 0, vertices: 0, curves: true },
    { id: 'QUADRADO',  label: 'QUADRADO',  sides: 4, vertices: 4, curves: false },
    { id: 'TRIANGULO', label: 'TRIÂNGULO', sides: 3, vertices: 3, curves: false },
    { id: 'RETANGULO', label: 'RETÂNGULO', sides: 4, vertices: 4, curves: false }
];

const NUMA_SOLIDS_3D = [
    { id: 'ESFERA',   label: 'ESFERA',   rolls: true,  realObject: 'BOLA' },
    { id: 'CUBO',     label: 'CUBO',     rolls: false, realObject: 'DADO' },
    { id: 'CILINDRO', label: 'CILINDRO', rolls: true,  realObject: 'LATA' },
    { id: 'CONE',     label: 'CONE',     rolls: true,  realObject: 'CHAPÉU DE FESTA' }
];

const NUMA_MONEY_BRL = [
    { value: 1,  type: 'COIN', label: 'R$ 1',  bg: '#FDE047', border: '#A16207', text: '#713F12' },
    { value: 2,  type: 'BILL', label: 'R$ 2',  bg: '#BAE6FD', border: '#0369A1', text: '#0C4A6E' },
    { value: 5,  type: 'BILL', label: 'R$ 5',  bg: '#E9D5FF', border: '#7E22CE', text: '#581C87' },
    { value: 10, type: 'BILL', label: 'R$ 10', bg: '#FECACA', border: '#B91C1C', text: '#7F1D1D' },
    { value: 20, type: 'BILL', label: 'R$ 20', bg: '#FEF08A', border: '#CA8A04', text: '#713F12' },
    { value: 50, type: 'BILL', label: 'R$ 50', bg: '#FED7AA', border: '#C2410C', text: '#7C2D12' }
];

const NUMA_MEASURES_PAIRS = [
    { pair: 'TAMANHO',     a: { id: 'GRANDE',   label: 'GRANDE' },   b: { id: 'PEQUENO',  label: 'PEQUENO' } },
    { pair: 'COMPRIMENTO', a: { id: 'COMPRIDO', label: 'COMPRIDO' }, b: { id: 'CURTO',    label: 'CURTO' } },
    { pair: 'ALTURA',      a: { id: 'ALTO',     label: 'ALTO' },     b: { id: 'BAIXO',    label: 'BAIXO' } },
    { pair: 'CAPACIDADE',  a: { id: 'CHEIO',    label: 'CHEIO' },    b: { id: 'VAZIO',    label: 'VAZIO' } },
    { pair: 'PESO',        a: { id: 'PESADO',   label: 'PESADO' },   b: { id: 'LEVE',     label: 'LEVE' } },
    { pair: 'LARGURA',     a: { id: 'LARGO',    label: 'LARGO' },    b: { id: 'ESTREITO', label: 'ESTREITO' } },
    { pair: 'TEMPERATURA', a: { id: 'QUENTE',   label: 'QUENTE' },   b: { id: 'FRIO',     label: 'FRIO' } },
    { pair: 'QUANTIDADE',  a: { id: 'MUITOS',   label: 'MUITOS' },   b: { id: 'POUCOS',   label: 'POUCOS' } }
];

/* ============================================================================
   5. GERADORES PROCEDURAIS (CONJUNTOS C/C*, BASE 10, FORMAS 2D/3D, REAL BRL)
   ============================================================================ */
function buildShapeSVG(shapeId, colorHex = '#2563EB', sizePx = 64, rotDeg = 0) {
    const id = String(shapeId || 'CIRCULO').toUpperCase();
    const s = Number(sizePx) || 64;
    const rot = rotDeg ? ` transform="rotate(${rotDeg} 32 32)"` : '';
    let inner = '';

    if (id === 'CIRCULO') {
        inner = `<circle cx="32" cy="32" r="22" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5"/>`;
    } else if (id === 'QUADRADO') {
        inner = `<rect x="12" y="12" width="40" height="40" rx="4" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5"${rot}/>`;
    } else if (id === 'TRIANGULO') {
        inner = `<polygon points="32,10 54,52 10,52" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"${rot}/>`;
    } else if (id === 'RETANGULO') {
        inner = `<rect x="7" y="18" width="50" height="28" rx="4" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5"${rot}/>`;
    } else if (id === 'ESFERA') {
        inner = `<circle cx="32" cy="32" r="22" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5"/>
                 <ellipse cx="25" cy="24" rx="7" ry="4" fill="#FFFFFF" opacity="0.45" transform="rotate(-28 25 24)"/>`;
    } else if (id === 'CUBO') {
        inner = `<polygon points="14,22 32,12 50,22 32,32" fill="${colorHex}" stroke="#0F172A" stroke-width="2.2"/>
                 <polygon points="14,22 32,32 32,52 14,42" fill="${colorHex}" fill-opacity="0.85" stroke="#0F172A" stroke-width="2.2"/>
                 <polygon points="50,22 32,32 32,52 50,42" fill="${colorHex}" fill-opacity="0.65" stroke="#0F172A" stroke-width="2.2"/>`;
    } else if (id === 'CILINDRO') {
        inner = `<path d="M16 18v28c0 4 7 7 16 7s16-3 16-7V18" fill="${colorHex}" stroke="#0F172A" stroke-width="2.2"/>
                 <ellipse cx="32" cy="18" rx="16" ry="6.5" fill="${colorHex}" stroke="#0F172A" stroke-width="2.2"/>
                 <ellipse cx="32" cy="18" rx="16" ry="6.5" fill="#FFFFFF" opacity="0.3"/>`;
    } else if (id === 'CONE') {
        inner = `<path d="M32 10L14 48c0 3.5 8 6.5 18 6.5s18-3 18-6.5L32 10z" fill="${colorHex}" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
                 <ellipse cx="32" cy="48" rx="18" ry="6" fill="#0F172A" opacity="0.16"/>`;
    } else {
        inner = `<circle cx="32" cy="32" r="20" fill="${colorHex}" stroke="#0F172A" stroke-width="2.5"/>`;
    }
    return `<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true">${inner}</svg>`;
}

/* Gerador Procedural de Conjuntos C e C* (Ca=espaço, Cb=itens mistos, Cc=tamanho, Cd=forma, Ce=tudo) */
function buildProceduralSetHTML(quantity, variantMode = 'STD', opts = {}) {
    const qty = Math.max(0, Math.min(20, parseInt(quantity, 10) || 0));
    if (qty === 0) {
        return `<div class="numa-set-box numa-set-empty" aria-label="Conjunto vazio (0)"></div>`;
    }

    const mode = String(variantMode || 'STD').toUpperCase();
    const baseItem = opts.item || NUMA_COUNTING_ITEMS[Math.floor(Math.random() * NUMA_COUNTING_ITEMS.length)];
    const useShapes = (mode === 'CD' || mode === 'CE' || opts.forceShapes);
    const scatter = (mode === 'CA' || mode === 'CE');
    const varySize = (mode === 'CC' || mode === 'CE');
    const mixedItems = (mode === 'CB' || mode === 'CE');

    const basePx = qty <= 3 ? 44 : (qty <= 6 ? 36 : (qty <= 10 ? 28 : 22));
    const shapesPool = ['CIRCULO', 'QUADRADO', 'TRIANGULO'];
    const colorsPool = ['#EF4444', '#2563EB', '#10B981', '#F59E0B', '#9333EA'];

    const nodes = [];
    for (let i = 0; i < qty; i++) {
        const px = varySize ? Math.round(basePx * (0.72 + ((i * 37) % 55) / 100)) : basePx;
        const jitterX = scatter ? Math.round((((i * 53) % 19) - 9) * 1.1) : 0;
        const jitterY = scatter ? Math.round((((i * 29) % 17) - 8) * 1.1) : 0;
        const styleStr = `width:${px}px; height:${px}px; transform:translate(${jitterX}px, ${jitterY}px); flex-shrink:0; display:inline-flex; align-items:center; justify-content:center;`;

        if (useShapes) {
            const sh = mixedItems ? shapesPool[i % shapesPool.length] : (opts.shapeId || shapesPool[0]);
            const col = mixedItems ? colorsPool[i % colorsPool.length] : (opts.colorHex || baseItem.color || '#2563EB');
            nodes.push(`<span class="numa-set-unit" style="${styleStr}">${buildShapeSVG(sh, col, px)}</span>`);
        } else {
            const it = mixedItems ? NUMA_COUNTING_ITEMS[(i * 3) % NUMA_COUNTING_ITEMS.length] : baseItem;
            const fbSvg = buildShapeSVG('CIRCULO', it.color || '#2563EB', px);
            nodes.push(`<span class="numa-set-unit" style="${styleStr}">
                <img src="${it.img}" alt="" style="width:100%; height:100%; object-fit:contain;" draggable="false" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='inline-flex';">
                <span style="display:none;">${fbSvg}</span>
            </span>`);
        }
    }

    const layoutClass = scatter ? 'numa-set-scatter' : (qty <= 5 ? 'numa-set-row' : 'numa-set-grid');
    return `<div class="numa-set-box ${layoutClass}" data-qty="${qty}" data-variant="${mode}">${nodes.join('')}</div>`;
}

/* Gerador Procedural de Blocos Base 10 (Barras de Dezena + Cubos de Unidade) */
function buildBase10HTML(numberVal) {
    const n = Math.max(0, Math.min(99, parseInt(numberVal, 10) || 0));
    const tens = Math.floor(n / 10);
    const ones = n % 10;

    let tensHTML = '';
    for (let t = 0; t < tens; t++) {
        tensHTML += `<div class="numa-b10-rod" title="1 Dezena">${'<span></span>'.repeat(10)}</div>`;
    }
    let onesHTML = '';
    for (let u = 0; u < ones; u++) {
        onesHTML += `<span class="numa-b10-cube" title="1 Unidade"></span>`;
    }

    return `
        <div class="numa-b10-wrap" data-value="${n}">
            ${tens > 0 ? `<div class="numa-b10-tens">${tensHTML}</div>` : ''}
            ${ones > 0 ? `<div class="numa-b10-ones">${onesHTML}</div>` : ''}
            ${n === 0 ? `<div class="numa-set-empty"></div>` : ''}
        </div>
    `;
}

/* Gerador Procedural de Moedas e Cédulas do Real Brasileiro */
function buildMoneyBRLHTML(value, size = 'md') {
    const meta = NUMA_MONEY_BRL.find(m => m.value === Number(value)) || NUMA_MONEY_BRL[0];
    if (meta.type === 'COIN') {
        const px = size === 'sm' ? 44 : 58;
        return `<div class="numa-brl-coin" style="width:${px}px; height:${px}px; background:${meta.bg}; border-color:${meta.border}; color:${meta.text};">
            <span>R$</span><strong>${meta.value}</strong>
        </div>`;
    }
    const w = size === 'sm' ? 76 : 104;
    const h = size === 'sm' ? 40 : 52;
    return `<div class="numa-brl-bill" style="width:${w}px; height:${h}px; background:${meta.bg}; border-color:${meta.border}; color:${meta.text};">
        <span class="numa-brl-corner">${meta.value}</span>
        <strong>${meta.label}</strong>
    </div>`;
}

function getNumberSpokenText(n) {
    const val = parseInt(n, 10);
    if (isNaN(val)) return String(n || '');
    if (NUMA_NUMBER_WORDS[val]) return NUMA_NUMBER_WORDS[val].toLowerCase();
    if (val > 20 && val < 100) {
        const ten = Math.floor(val / 10) * 10;
        const unit = val % 10;
        return `${(NUMA_NUMBER_WORDS[ten] || ten).toLowerCase()} e ${(NUMA_NUMBER_WORDS[unit] || unit).toLowerCase()}`;
    }
    return String(val);
}

/* ============================================================================
   6. ECONOMIA DE FICHAS, ARCADE E MANIFESTO OFFLINE DO NUMAMTS
   ============================================================================ */
const DEFAULT_TOKEN_STATE = {
    balance: 0,
    totalEarned: 0,
    rules: {
        enabled: true,
        schedule: 'BLOCK',
        frRatio: 3,
        pointsPerMasteryBlock: 2,
        bonusOnConsolidation: 5,
        requirePinOnRocket: true,
        enableImmediateMiniReward: false,
        immediateMiniRewardDurationSec: 20
    },
    storeCatalog: [
        { id: 'premio_pausa', title: 'Pausa Livre (2 min)', cost: 6, icon: '★', desc: 'Descanso ou atividade livre escolhida pelo aluno.' },
        { id: 'premio_desenho', title: 'Desenho / Massinha', cost: 10, icon: '◆', desc: '5 minutos de atividade sensorial ou artística.' }
    ],
    ledger: []
};

const DEFAULT_ARCADE_MANIFEST = [
    { id: 'baloes', title: 'Estourar Balões', file: './arcade/baloes.html', cost: 4, durationSec: 45, icon: '●' }
];

function getFullOfflineAssetsManifest() {
    const core = [
        './', './index.html', './style.css', './animations.css',
        './avatar/avatar-studio.css', './database.js', './animations.js',
        './avatar/avatar-parts.js', './avatar/avatar-studio.js',
        './auth.js', './sync.js', './app.js', './manifest.json'
    ];
    const backgrounds = [
        './assets/img/bg/bg-gatekeeper.webp', './assets/img/bg/bg-lobby.webp',
        './assets/img/bg/bg-home.webp', './assets/img/bg/bg-dashboard.webp',
        './assets/img/bg/bg-complements.webp', './assets/img/bg/bg-settings.webp',
        './assets/img/bg/bg-game-default.webp'
    ];
    const uiAssets = [
        './assets/icons/coin.webp',
        './assets/icons/role-analista.webp', './assets/icons/role-aplicador.webp',
        './assets/icons/home-iniciar.webp', './assets/icons/home-telemetria.webp',
        './assets/icons/home-complementos.webp', './assets/icons/home-configuracoes.webp',
        './assets/icons/comp-oficina.webp', './assets/icons/comp-fichas.webp',
        './assets/icons/comp-arcade.webp', './assets/icons/comp-impressao.webp',
        './assets/icons/comp-manuais.webp'
    ];
    const countingImgs = NUMA_COUNTING_ITEMS.map(it => it.img);

    return {
        groups: [
            { label: 'Preparando base do NumaMTS...', urls: core },
            { label: 'Baixando cenários e fundos...', urls: backgrounds },
            { label: 'Salvando ícones e interface...', urls: uiAssets },
            { label: 'Guardando objetos de contagem...', urls: countingImgs }
        ],
        all: [...new Set([...core, ...backgrounds, ...uiAssets, ...countingImgs])]
    };
}

window.NumaGenerators = {
    buildShapeSVG,
    buildProceduralSetHTML,
    buildBase10HTML,
    buildMoneyBRLHTML,
    getNumberSpokenText
};
