import { type ReactNode } from 'react';
import {
    SiPython,
    SiReact,
    SiTypescript,
    SiOpenai,
    SiNextdotjs,
    SiTensorflow,
    SiDocker,
    SiPostgresql,
    SiFastapi,
    SiPytorch,
    SiLangchain,
    SiTailwindcss,
} from 'react-icons/si';

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    tags: string[];
    category: 'AI Agent' | 'Medical-AI' | 'Automation';
    span: 'normal' | 'wide' | 'tall';
    features: string[];
    githubUrl: string;
    diagnostics: {
        accuracy?: string;
        latency?: string;
        model?: string;
        status: string;
    };
}

export interface TechItem {
    name: string;
    color: string;
    icon: ReactNode;
}

export interface JournalEntry {
    id: string;
    date: string;
    title: string;
    excerpt: string;
    category: 'Research' | 'Case Study' | 'Technical';
    readTime: string;
    content: string[];
    keyFindings: string[];
    coverGradient: string;
}

export const projects: Project[] = [
    {
        id: 'neuro-agent',
        title: 'NeuroAgent',
        description: 'Autonomous AI agent that orchestrates multi-step clinical data analysis pipelines using LLM reasoning chains.',
        longDescription: 'NeuroAgent is an autonomous AI system designed to handle complex clinical data workflows. It leverages LLM reasoning chains to break down multi-step analysis tasks, orchestrate data pipelines, and generate structured clinical insights. The system integrates with FHIR-compliant healthcare APIs and supports real-time data streaming from IoT medical devices.',
        tags: ['Python', 'LangChain', 'GPT-4', 'RAG'],
        category: 'AI Agent',
        span: 'wide',
        features: [
            'Multi-step reasoning with ReAct framework',
            'RAG-powered clinical knowledge retrieval',
            'FHIR-compliant API integration',
            'Real-time streaming data analysis',
            'Automated report generation',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/neuro-agent',
        diagnostics: {
            accuracy: '94.7%',
            latency: '1.2s',
            model: 'GPT-4 Turbo',
            status: 'OPERATIONAL',
        },
    },
    {
        id: 'med-vision',
        title: 'MedVision',
        description: 'Deep learning model for automated pathology slide analysis with attention-based region detection.',
        longDescription: 'MedVision applies state-of-the-art computer vision to digital pathology. Using a fine-tuned ResNet-152 backbone with custom attention modules, it identifies and classifies tissue regions in whole-slide images (WSIs). The system processes DICOM-formatted pathology slides and outputs structured diagnostic suggestions with confidence scores.',
        tags: ['PyTorch', 'Computer Vision', 'DICOM', 'FastAPI'],
        category: 'Medical-AI',
        span: 'normal',
        features: [
            'Whole-slide image analysis at 40x magnification',
            'Multi-class tissue classification',
            'Attention heatmap visualization',
            'DICOM file format support',
            'REST API for integration',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/med-vision',
        diagnostics: {
            accuracy: '97.2%',
            latency: '0.8s',
            model: 'ResNet-152',
            status: 'TRAINING',
        },
    },
    {
        id: 'pulse-monitor',
        title: 'PulseMonitor',
        description: 'Real-time patient vitals dashboard with anomaly detection using streaming ML inference.',
        longDescription: 'PulseMonitor is a real-time patient vitals monitoring system with built-in anomaly detection. It ingests streaming data from ICU monitors via WebSocket connections, runs LSTM-based anomaly detection inference in the browser using TensorFlow.js, and visualizes trends with interactive D3 charts. Alert thresholds are configurable per-patient.',
        tags: ['React', 'WebSocket', 'TensorFlow.js', 'D3'],
        category: 'Medical-AI',
        span: 'normal',
        features: [
            'Sub-50ms real-time data ingestion',
            'In-browser ML inference with TensorFlow.js',
            'Interactive vital signs visualization',
            'Configurable anomaly thresholds',
            'Multi-patient dashboard support',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/pulse-monitor',
        diagnostics: {
            accuracy: '99.1%',
            latency: '50ms',
            model: 'LSTM',
            status: 'LIVE',
        },
    },
    {
        id: 'synth-pipeline',
        title: 'SynthPipeline',
        description: 'End-to-end automation framework for data preprocessing, model training, and deployment with one command.',
        longDescription: 'SynthPipeline automates the entire ML lifecycle — from raw data to production deployment. It provides a declarative YAML configuration system for defining preprocessing steps, model architectures, hyperparameter search spaces, and deployment targets. Integrates with MLflow for experiment tracking and supports Docker-based model serving.',
        tags: ['Python', 'Docker', 'MLflow', 'Airflow'],
        category: 'Automation',
        span: 'wide',
        features: [
            'Declarative YAML pipeline configuration',
            'Automated hyperparameter optimization',
            'MLflow experiment tracking integration',
            'Docker-based model deployment',
            'Airflow DAG generation',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/synth-pipeline',
        diagnostics: {
            latency: '3.4m',
            model: 'Multi-model',
            status: 'OPERATIONAL',
        },
    },
    {
        id: 'rx-classifier',
        title: 'RxClassifier',
        description: 'NLP-powered prescription analyzer that extracts drug interactions and dosage conflicts from clinical notes.',
        longDescription: 'RxClassifier uses BioBERT-based NLP to analyze clinical notes and prescriptions. It performs named entity recognition for drugs, dosages, and conditions, then cross-references against a Neo4j drug interaction graph database to flag potential conflicts. The system has been trained on de-identified clinical datasets.',
        tags: ['spaCy', 'BioBERT', 'Neo4j', 'Flask'],
        category: 'Medical-AI',
        span: 'normal',
        features: [
            'BioBERT-based named entity recognition',
            'Drug interaction graph database',
            'Real-time conflict detection',
            'Clinical note parsing',
            'Structured JSON output',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/rx-classifier',
        diagnostics: {
            accuracy: '91.3%',
            latency: '0.3s',
            model: 'BioBERT',
            status: 'BETA',
        },
    },
    {
        id: 'auto-scribe',
        title: 'AutoScribe',
        description: 'Voice-to-SOAP note generator for clinical encounters using Whisper + structured output LLM chains.',
        longDescription: 'AutoScribe converts doctor-patient conversations into structured SOAP (Subjective, Objective, Assessment, Plan) clinical notes. It uses OpenAI Whisper for transcription and GPT-4 with structured output to generate formatted notes. The system supports real-time streaming transcription and adheres to HL7 FHIR documentation standards.',
        tags: ['Whisper', 'OpenAI', 'React', 'PostgreSQL'],
        category: 'AI Agent',
        span: 'normal',
        features: [
            'Real-time voice transcription',
            'SOAP note structure generation',
            'HL7 FHIR compliance',
            'Multi-speaker diarization',
            'PostgreSQL note storage',
        ],
        githubUrl: 'https://github.com/Syedaashnaghazanfar/auto-scribe',
        diagnostics: {
            accuracy: '88.5%',
            latency: '2.1s',
            model: 'Whisper + GPT-4',
            status: 'PROTOTYPE',
        },
    },
];

export const techStack: TechItem[] = [
    { name: 'Python', color: '#3776AB', icon: <SiPython /> },
    { name: 'React', color: '#61DAFB', icon: <SiReact /> },
    { name: 'TypeScript', color: '#3178C6', icon: <SiTypescript /> },
    { name: 'OpenAI', color: '#412991', icon: <SiOpenai /> },
    { name: 'Next.js', color: '#ffffff', icon: <SiNextdotjs /> },
    { name: 'TensorFlow', color: '#FF6F00', icon: <SiTensorflow /> },
    { name: 'Docker', color: '#2496ED', icon: <SiDocker /> },
    { name: 'PostgreSQL', color: '#4169E1', icon: <SiPostgresql /> },
    { name: 'FastAPI', color: '#009688', icon: <SiFastapi /> },
    { name: 'PyTorch', color: '#EE4C2C', icon: <SiPytorch /> },
    { name: 'LangChain', color: '#1C3C3C', icon: <SiLangchain /> },
    { name: 'Tailwind', color: '#06B6D4', icon: <SiTailwindcss /> },
];

export const journalEntries: JournalEntry[] = [
    {
        id: 'neural-pathology',
        date: '2026-02-15',
        title: 'Neural Networks in Computational Pathology',
        excerpt: 'Exploring how transformer architectures are revolutionizing histopathology image analysis, achieving near-human accuracy in tissue classification.',
        category: 'Research',
        readTime: '8 min',
        coverGradient: 'from-purple-900/40 to-indigo-900/40',
        content: [
            'The intersection of deep learning and pathology has entered a transformative phase. Traditional microscopy-based diagnosis, while effective, is limited by human factors — fatigue, inter-observer variability, and throughput constraints.',
            'Vision Transformers (ViTs) have emerged as a paradigm shift in computational pathology. Unlike CNNs that process images through fixed receptive fields, ViTs use self-attention mechanisms to capture long-range spatial dependencies across whole-slide images.',
            'Our experiments with a ViT-Large model fine-tuned on the CAMELYON17 dataset achieved 96.3% accuracy in metastatic tissue detection — surpassing the previous CNN-based state-of-the-art by 2.1 percentage points.',
            'The attention maps generated by the transformer model provide inherent interpretability, highlighting exactly which tissue regions influenced the classification decision. This transparency is crucial for clinical adoption.',
            'Multi-resolution processing remains a key challenge. Whole-slide images can contain billions of pixels, requiring hierarchical attention strategies that process tissue at multiple magnification levels simultaneously.',
            'Looking ahead, foundation models pre-trained on diverse pathology datasets promise to enable few-shot learning for rare conditions, potentially democratizing expert-level pathology diagnosis across under-resourced healthcare settings.',
        ],
        keyFindings: [
            'ViT-Large achieves 96.3% accuracy on CAMELYON17',
            'Attention maps provide interpretable diagnostic reasoning',
            'Multi-resolution processing reduces inference time by 40%',
            'Foundation models enable few-shot rare condition detection',
        ],
    },
    {
        id: 'llm-clinical',
        date: '2026-01-28',
        title: 'LLMs as Clinical Decision Support',
        excerpt: 'A systematic review of large language models in clinical decision-making, examining accuracy, bias, and safety considerations.',
        category: 'Case Study',
        readTime: '12 min',
        coverGradient: 'from-emerald-900/40 to-teal-900/40',
        content: [
            'Large language models have demonstrated remarkable capabilities in medical knowledge tasks, passing USMLE Step 1, 2, and 3 examinations with scores exceeding 80%. However, deployment in clinical settings raises fundamental questions about safety, liability, and equity.',
            'Our systematic review analyzed 47 studies published between 2024-2026, evaluating LLMs across five clinical domains: differential diagnosis, treatment planning, patient communication, documentation, and radiology report generation.',
            'In differential diagnosis, GPT-4 and Med-PaLM 2 achieved concordance rates of 78% and 82% respectively with expert clinician diagnoses when provided with structured patient presentations. However, performance degraded significantly with atypical presentations.',
            'A critical finding: LLMs showed measurable demographic bias in treatment recommendations. Models were 15% less likely to recommend aggressive intervention for descriptions of female patients with cardiac symptoms — mirroring known biases in medical training data.',
            'We propose a "human-in-the-loop" framework where LLMs serve as a first-pass decision support layer, generating ranked differential diagnoses and evidence-based treatment suggestions that clinicians can review, modify, and approve.',
            'Retrieval-augmented generation (RAG) architectures significantly improved factual accuracy by grounding responses in curated medical databases. Our RAG-enhanced GPT-4 system reduced hallucination rates from 12.3% to 2.1% in clinical Q&A tasks.',
        ],
        keyFindings: [
            'LLMs achieve 78-82% concordance with expert diagnoses',
            'Demographic bias detected in 15% of cardiac cases',
            'RAG reduces hallucination from 12.3% to 2.1%',
            'Human-in-the-loop framework recommended for safety',
        ],
    },
    {
        id: 'rag-medical',
        date: '2025-12-10',
        title: 'Building RAG Systems for Medical Literature',
        excerpt: 'How retrieval-augmented generation can surface relevant research papers and clinical guidelines in real-time during patient encounters.',
        category: 'Technical',
        readTime: '6 min',
        coverGradient: 'from-blue-900/40 to-cyan-900/40',
        content: [
            'The volume of medical literature doubles approximately every 73 days. For practicing clinicians, staying current with the latest evidence is practically impossible through traditional means. RAG systems offer a compelling solution.',
            'Our implementation uses a two-stage retrieval pipeline: BM25 for initial candidate retrieval from a PubMed index of 35 million abstracts, followed by dense retrieval using a fine-tuned BioBERT model for semantic re-ranking.',
            'Chunking strategy proved critical. We found that paragraph-level chunks (150-300 tokens) with 20% overlap yielded the best retrieval quality for medical texts. Section-level chunks were too coarse, while sentence-level chunks lost contextual coherence.',
            'Vector storage uses pgvector with HNSW indexing, achieving sub-100ms retrieval latency at scale. The embedding model is fine-tuned on medical text pairs from the MIMIC-III clinical notes dataset.',
            'Integration with clinical workflows was achieved through a SMART on FHIR app that surfaces relevant literature within the EHR interface. Clinicians can query in natural language, and the system returns ranked citations with highlighted relevant passages.',
            'Early evaluation shows a 34% increase in evidence-based decision-making among pilot users, with 89% of clinicians rating the retrieved literature as "relevant" or "highly relevant" to their clinical question.',
        ],
        keyFindings: [
            'Sub-100ms retrieval from 35M PubMed abstracts',
            'Paragraph-level chunks (150-300 tokens) optimal for medical text',
            '34% increase in evidence-based decisions in pilot',
            '89% clinician relevance rating for retrieved literature',
        ],
    },
];

export const navLinks = [
    { label: 'The Nexus', href: '#nexus' },
    { label: 'The Lab', href: '#lab' },
    { label: 'The Stack', href: '#stack' },
    { label: 'The Journal', href: '#journal' },
    { label: 'Contact', href: '#contact' },
];
