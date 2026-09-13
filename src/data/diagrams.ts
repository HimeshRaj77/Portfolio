export const codeReviewerArchitectureDiagram = `graph TD
    subgraph Client [Client Application]
        UI[JavaFX Interactive Editor]
        HM[Heatmap Renderer]
    end

    subgraph Backend [Backend Service]
        API[RESTful API Controller]
        AST[JavaParser AST Engine]
    end

    subgraph Local_AI_Environment [Privacy-Secured AI Layer]
        LLM[(Local Ollama LLM)]
    end

    %% Flow Steps
    UI -- "1. Submit Source Files" --> API
    API -- "2. Route for Static Analysis" --> AST
    AST -- "3. Return Code Smells & AST Context" --> API
    API -- "4. Inject Context into Prompt (Zero Egress)" --> LLM
    LLM -- "5. Return Refactoring Suggestions" --> API
    API -- "6a. Asynchronous Data Stream" --> HM
    API -- "6b. Processed Results" --> UI

    classDef client fill:#15232a,stroke:#5b9ca8,color:#e6faff,stroke-width:2px;
    classDef backend fill:#1b3134,stroke:#8ff5ff,color:#efffff,stroke-width:2px;
    classDef ai fill:#12252a,stroke:#5fdbe5,color:#e0fbf7,stroke-width:2px;

    class UI,HM client;
    class API,AST backend;
    class LLM ai;`;

  export const zeroVaultArchitectureDiagram = `graph LR
    subgraph External_Providers [Data Providers]
      OrgA[Organization A Database]
      OrgB[Organization B Database]
    end

    subgraph ZeroVault_Core [ZeroVault Secure Enclave - Spring Boot]
      Gateway[API Gateway / Auth]
      Anonymizer[PII Masking & Anonymization Engine]
      CleanRoom((Secure Data Clean Room))
      Analytics[Aggregated Analytics Engine]
    end

    subgraph External_Consumers [Data Consumers]
      Dashboard[Authorized Viewer / Dashboard]
    end

    %% Flow Steps
    OrgA -- "Encrypted PII Data" --> Gateway
    OrgB -- "Encrypted PII Data" --> Gateway
    Gateway -- "Validate & Route" --> Anonymizer
    Anonymizer -- "De-identified Datasets" --> CleanRoom
    CleanRoom -- "Run Joint Computations" --> Analytics
    Analytics -- "Aggregated Insights (No Raw PII)" --> Dashboard

    classDef provider fill:#15232a,stroke:#5b9ca8,color:#e6faff,stroke-width:2px;
    classDef core fill:#1b3134,stroke:#8ff5ff,color:#efffff,stroke-width:2px;
    classDef consumer fill:#12252a,stroke:#5fdbe5,color:#e0fbf7,stroke-width:2px;

    class OrgA,OrgB provider;
    class Gateway,Anonymizer,CleanRoom,Analytics core;
    class Dashboard consumer;`;

  export const floatChatArchitectureDiagram = `graph TD
    subgraph Data_Ingestion [ETL & Indexing Pipeline]
      Raw[(Raw NetCDF Datasets)] --> ETL[ETL Processing Engine]
      ETL -- "Convert & Partition" --> Parquet[(Parquet Data Lake)]
      ETL -- "Vectorize & Compress" --> Chroma[(ChromaDB Vector Store)]
      ETL -- "Extract Spatial Metadata" --> SQLite[(SQLite Geospatial Index)]
    end

    subgraph Query_Engine [Hybrid Retrieval System]
      Client[Analytics Dashboard] --> API[Query Controller]

      API -- "1. Spatial Lookup (<50ms)" --> SQLite
      API -- "2. Semantic/RAG Query" --> Chroma
      API -- "3. Fetch Targeted Partitions" --> Parquet

      SQLite -.-> API
      Chroma -.-> API
      Parquet -.-> API

      API -- "Aggregated 10-100x Faster Results" --> Client
    end

    classDef storage fill:#15232a,stroke:#5b9ca8,color:#e6faff,stroke-width:2px;
    classDef process fill:#1b3134,stroke:#8ff5ff,color:#efffff,stroke-width:2px;
    classDef client fill:#12252a,stroke:#5fdbe5,color:#e0fbf7,stroke-width:2px;

    class Raw,Parquet,Chroma,SQLite storage;
    class ETL,API process;
    class Client client;`;

  export const streamHubArchitectureDiagram = `graph LR
    subgraph Content_Ingestion [Ingestion Pipeline]
      Upload[Raw Video Upload] --> FFmpeg[FFmpeg Wrapper]
      FFmpeg -- "Extract Metadata (-50% ingestion time)" --> MetaDB[(Metadata Store)]
      FFmpeg -- "Process & Chunk" --> Storage[(Media Storage)]
    end

    subgraph Streaming_Core [Java NIO Server - Constant Memory Footprint]
      NIO((NIO Event Loop / Selector))
      Handler[Byte-Range Request Handler]
    end

    subgraph Clients [500+ Concurrent Sessions]
      C1[Client Player 1]
      C2[Client Player 2]
      CN[Client Player N]
    end

    %% Flow Steps
    C1 & C2 & CN -- "HTTP RFC 7233 (Partial Requests)" --> NIO
    NIO -- "Non-blocking Routing" --> Handler
    Handler -- "Calculate Byte Offsets" --> MetaDB
    Handler -- "Fetch Partial Content" --> Storage
    Storage -.-> Handler
    Handler -- "Stream Chunks" --> NIO
    NIO -- "Delivery (-35% buffering latency)" --> C1 & C2 & CN

    classDef core fill:#1b3134,stroke:#8ff5ff,color:#efffff,stroke-width:2px;
    classDef io fill:#15232a,stroke:#5b9ca8,color:#e6faff,stroke-width:2px;
    classDef external fill:#12252a,stroke:#5fdbe5,color:#e0fbf7,stroke-width:2px;

    class NIO,Handler core;
    class MetaDB,Storage io;
    class Upload,FFmpeg,C1,C2,CN external;`;

export const predefinedExamples = {
  system_flow: `flowchart LR
User --> API
API --> Service
Service --> Database`,
  rag_pipeline: `flowchart LR
Input --> Chunking
Chunking --> Embedding
Embedding --> VectorDB
Query --> Retriever
Retriever --> Context
Context --> LLM
LLM --> Output`,
  architecture: `graph TD
Frontend --> Backend
Backend --> ML_Model
Backend --> Database
ML_Model --> VectorDB`,
} as const;

type ProjectDiagram = {
  title: string;
  chart: string;
};

const projectDiagrams: Record<string, ProjectDiagram[]> = {
  codereviewer: [
    {
      title: "System Architecture",
      chart: codeReviewerArchitectureDiagram,
    },
    {
      title: "Request/Response Flow",
      chart: predefinedExamples.system_flow,
    },
  ],
  floatchat: [
    {
      title: "ETL and Hybrid Retrieval Architecture",
      chart: floatChatArchitectureDiagram,
    },
  ],
  streamhub: [
    {
      title: "NIO Streaming Architecture",
      chart: streamHubArchitectureDiagram,
    },
  ],
  zerovault: [
    {
      title: "Secure Clean Room Architecture",
      chart: zeroVaultArchitectureDiagram,
    },
  ],
};

export function getProjectDiagrams(slug: string): ProjectDiagram[] {
  return projectDiagrams[slug] ?? [];
}
