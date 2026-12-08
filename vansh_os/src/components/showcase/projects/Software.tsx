import React from 'react';
import ResumeDownload from '../ResumeDownload';

export interface SoftwareProjectsProps {}

const SoftwareProjects: React.FC<SoftwareProjectsProps> = (props) => {
    const launch3DPortfolio = () => {
        if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'toggleOS' }, '*');
        } else {
            window.location.href = '/portfolio/index.html';
        }
    };

    return (
        <div className="site-page-content">
            <h1>Software & AI Engineering</h1>
            <h3>Selected Machine Learning & Agentic Systems</h3>
            <br />
            <p>
                Below are some of my core machine learning systems, fine-tuned models, autonomous agent frameworks, and open-source platforms built and deployed end-to-end.
            </p>
            <br />
            <ResumeDownload />
            <br />

            <div style={{ marginBottom: 20 }}>
                <button
                    onClick={launch3DPortfolio}
                    style={{
                        padding: '10px 18px',
                        background: '#000080',
                        color: '#00ffcc',
                        border: '2px outset #ffffff',
                        fontSize: 13,
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontFamily: 'MSSerif, monospace'
                    }}
                >
                    ► LAUNCH IN NEURAL SPACE (3D)
                </button>
            </div>

            {/* PROJECT 1: FILEGENIE */}
            <div className="text-block">
                <h2>FileGenie — Content-Based File Classification & Security Engine</h2>
                <br />
                <p>
                    <b>Architecture:</b> scikit-learn, Random Forest, FastAPI, Shannon Entropy, React 18, SQLAlchemy, JWT.
                </p>
                <br />
                <p>
                    Content-based file classification and security engine that inspects raw binary payloads to detect file types and catch disguised executables.
                </p>
                <br />
                <h3>Key Highlights:</h3>
                <ul>
                    <li><p>Classifies files into <b>7 domains</b> from raw binary content with a <b>300-tree Random Forest</b> over a 16-feature pipeline (Shannon entropy, magic-byte signatures, null-byte distributions) — <b>95%+ accuracy, sub-1 ms CPU inference</b>.</p></li>
                    <li><p>Anti-spoofing heuristics catch <b>Windows PE executables disguised as .pdf/.jpg</b> and classify extension-less developer files such as Dockerfile and LICENSE.</p></li>
                    <li><p>Asynchronous <b>FastAPI streaming backend</b> with JWT authentication and a responsive <b>React 18</b> frontend featuring drag-and-drop batch processing and automated ZIP export.</p></li>
                </ul>
                <br />
                <h3>Links:</h3>
                <ul>
                    <li>
                        <a rel="noreferrer" target="_blank" href="https://github.com/Vansh-Sharmaa">
                            <p><b>[GitHub]</b> - github.com/Vansh-Sharmaa</p>
                        </a>
                    </li>
                </ul>
            </div>

            {/* PROJECT 2: RESEARCHMIND */}
            <div className="text-block">
                <h2>ResearchMind — Multi-Agent Research System</h2>
                <br />
                <p>
                    <b>Architecture:</b> LangGraph, LangChain, Tavily API, Ollama, Llama 3.1, Streamlit.
                </p>
                <br />
                <p>
                    An autonomous, cyclic multi-agent research pipeline designed to execute deep, fact-checked research loops on complex inquiries.
                </p>
                <br />
                <h3>Key Highlights:</h3>
                <ul>
                    <li><p>Built a multi-agent iterative research pipeline in <b>LangGraph orchestrating 4 specialized agents</b> (Search, Scrape, Writer, Critic) with cyclic revision loops.</p></li>
                    <li><p>Integrated <b>Tavily API</b> for real-time web retrieval, feeding structured context into agent prompts to eliminate hallucinations.</p></li>
                    <li><p>Migrated inference from proprietary APIs to a locally hosted <b>Llama 3.1 (8B)</b> model via Ollama, eliminating recurring per-token API costs.</p></li>
                    <li><p>Developed an interactive <b>Streamlit dashboard</b> with state persistence, real-time execution logging, retry logic, and fallback handlers.</p></li>
                </ul>
                <br />
                <h3>Links:</h3>
                <ul>
                    <li>
                        <a rel="noreferrer" target="_blank" href="https://github.com/Vansh-Sharmaa/Multi-agent-research-system">
                            <p><b>[GitHub]</b> - github.com/Vansh-Sharmaa/Multi-agent-research-system</p>
                        </a>
                    </li>
                </ul>
            </div>

            {/* PROJECT 3: LEXAI */}
            <div className="text-block">
                <h2>LexAI — Legal Document Intelligence Platform</h2>
                <br />
                <p>
                    <b>Architecture:</b> LangChain, FAISS, Sentence-Transformers (all-MiniLM-L6-v2), Map-Reduce, Streamlit.
                </p>
                <br />
                <p>
                    End-to-end legal Retrieval-Augmented Generation (RAG) platform delivering clause-level semantic search, risk auditing, and automated legal synthesis.
                </p>
                <br />
                <h3>Key Highlights:</h3>
                <ul>
                    <li><p>Developed an end-to-end legal RAG platform using <b>FAISS and Sentence Transformers (all-MiniLM-L6-v2)</b> for clause-level semantic search and question answering.</p></li>
                    <li><p>Implemented a <b>LangChain MapReduce summarization chain</b> with token-aware chunking to synthesize 10,000+ word legal contracts exceeding typical LLM context windows.</p></li>
                    <li><p>Integrated automated <b>risk-scoring and clause-comparison modules</b>; built a Streamlit UI for natural-language legal auditing.</p></li>
                </ul>
                <br />
                <h3>Links:</h3>
                <ul>
                    <li>
                        <a rel="noreferrer" target="_blank" href="https://github.com/Vansh-Sharmaa/LexAI">
                            <p><b>[GitHub]</b> - github.com/Vansh-Sharmaa/LexAI</p>
                        </a>
                    </li>
                </ul>
            </div>

            {/* PROJECT 4: NETSENTINEL */}
            <div className="text-block">
                <h2>NetSentinel: Autonomous NOC Engine</h2>
                <br />
                <p>
                    <b>Architecture:</b> FastAPI, Python, Docker, Prometheus Telemetry, ITIL Incident Automation.
                </p>
                <br />
                <p>
                    Production-ready Network Operations Center platform engineered with real-time multi-agent telemetry polling, topology-aware alarm correlation, and auto-generated ITIL incident dispatch.
                </p>
                <br />
                <h3>Links:</h3>
                <ul>
                    <li>
                        <a rel="noreferrer" target="_blank" href="https://github.com/Vansh-Sharmaa/NetSentinel">
                            <p><b>[GitHub]</b> - github.com/Vansh-Sharmaa/NetSentinel</p>
                        </a>
                    </li>
                </ul>
            </div>

            {/* PROJECT 5: QUERYGENIE */}
            <div className="text-block">
                <h2>QueryGenie: Multilingual Text-to-SQL Agent</h2>
                <br />
                <p>
                    <b>Architecture:</b> Groq LLMs, LangGraph, Whisper Voice AI, FastAPI, Self-Healing SQL AST.
                </p>
                <br />
                <p>
                    Multilingual Autonomous Text-to-SQL Agent supporting Hindi, Telugu, Hinglish, and English voice/text input with self-healing syntax correction loops.
                </p>
                <br />
                <h3>Links:</h3>
                <ul>
                    <li>
                        <a rel="noreferrer" target="_blank" href="https://github.com/Vansh-Sharmaa/QueryGenie">
                            <p><b>[GitHub]</b> - github.com/Vansh-Sharmaa/QueryGenie</p>
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default SoftwareProjects;
