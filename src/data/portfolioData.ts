export interface ImpactMetric {
  id: string;
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  accent: 'blue' | 'emerald' | 'cyan' | 'amber' | 'violet';
}

export interface SkillDomain {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  skills: string[];
  accent: 'blue' | 'emerald' | 'cyan' | 'amber' | 'violet';
}

export interface ExperienceAchievement {
  id: string;
  category: 'distributed' | 'fullstack' | 'ml-reliability';
  title: string;
  metricBadge: string;
  impactLabel: string;
  summary: string;
  architecturePattern: string;
  technologies: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  tech: string;
  layer: 'ingest' | 'process' | 'store' | 'serve';
  detail: string;
  slaMetric: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  featuredMetric: string;
  featuredMetricLabel: string;
  accent: 'blue' | 'emerald' | 'cyan' | 'amber' | 'violet';
  labType: 'observability' | 'tasks' | 'pipeline' | 'anomaly' | 'iam';
  techStack: string[];
  summary: string;
  highlights: string[];
  engineeringDecisions: {
    decision: string;
    rationale: string;
  }[];
  architectureNodes: ArchitectureNode[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  gpa: string;
  focus: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  shortIssuer: string;
  domain: string;
  accent: 'blue' | 'cyan' | 'amber' | 'violet';
}

export const PROFILE = {
  name: 'Tejaswi Devarapalli',
  initials: 'TD',
  role: 'Senior Software Engineer',
  headlineTags: [
    'Python Full Stack',
    'Distributed Systems',
    'Google Cloud',
    'Applied AI',
  ],
  location: 'Sunnyvale, CA 94086',
  phone: '(510) 766-1647',
  phoneHref: 'tel:+15107661647',
  email: 'devarapalli.lakshmitejaswi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tejaswi-swe',
  linkedinLabel: 'linkedin.com/in/tejaswi-swe',
  summary:
    'Software Engineer with 5 years of experience building Python-based backend platforms, full-stack applications, and distributed data-processing systems at Google. Experienced in designing scalable REST APIs, developing React applications, building event-driven architectures, and optimizing cloud-native workloads. Strong background in Python, JavaScript, distributed processing, database optimization, and Google Cloud Platform, with applied machine learning experience in anomaly detection and intelligent automation.',
};

export const HERO_IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'events',
    value: '2M+',
    label: 'Daily Cloud Events',
    detail: '99.9% delivery reliability via Pub/Sub & Dataflow DLQs',
    accent: 'blue',
  },
  {
    id: 'latency',
    value: '-42%',
    label: 'p95 API Latency',
    detail: '+35% request throughput via Redis caching & async Python',
    accent: 'emerald',
  },
  {
    id: 'bigquery',
    value: '-38%',
    label: 'BigQuery Runtime',
    detail: '32% fewer unnecessary data scans via partitioned tables',
    accent: 'cyan',
  },
  {
    id: 'availability',
    value: '99.9%',
    label: 'GKE Availability',
    detail: '150+ cloud services monitored across 12 engineering teams',
    accent: 'amber',
  },
  {
    id: 'precision',
    value: '87%',
    label: 'ML Anomaly Precision',
    detail: 'Historical cloud utilization vs. incidents with Scikit-learn',
    accent: 'violet',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    badge: 'Core Polyglot',
    description: 'Production systems in Python & TypeScript with strong Java & SQL foundations.',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    accent: 'blue',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend & APIs',
    badge: 'Async & Scale',
    description: 'High-throughput REST services, Celery workers, and microservices patterns.',
    skills: [
      'Django',
      'Flask',
      'FastAPI',
      'RESTful APIs',
      'Asynchronous Programming',
      'Celery',
      'Microservices Architecture',
    ],
    accent: 'emerald',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend UI',
    badge: 'React & TS',
    description: 'Real-time operational consoles, accessible state graphs, and responsive UX.',
    skills: ['React.js', 'Redux', 'TypeScript', 'HTML5', 'CSS3', 'Responsive Application Development'],
    accent: 'cyan',
  },
  {
    id: 'gcp',
    title: 'Google Cloud Platform',
    shortTitle: 'Google Cloud',
    badge: 'Cloud-Native',
    description: 'End-to-end cloud architecture spanning streaming, storage, GKE, IAM & telemetry.',
    skills: [
      'Google Cloud Platform (GCP)',
      'BigQuery',
      'Cloud Pub/Sub',
      'Dataflow',
      'Cloud Storage',
      'Google Kubernetes Engine (GKE)',
      'Cloud Spanner',
      'Cloud Logging',
      'Cloud Monitoring',
      'Identity and Access Management (IAM)',
    ],
    accent: 'blue',
  },
  {
    id: 'distributed',
    title: 'Distributed Systems',
    shortTitle: 'Distributed',
    badge: 'Resilience',
    description: 'Idempotent message processing, backpressure control, and fault-tolerant topology.',
    skills: [
      'Event-Driven Architecture',
      'Message Queues',
      'Distributed Processing',
      'Caching',
      'Concurrency',
      'Fault Tolerance',
      'Service Discovery',
    ],
    accent: 'violet',
  },
  {
    id: 'databases',
    title: 'Databases & Modeling',
    shortTitle: 'Databases',
    badge: 'Storage & Query',
    description: 'Relational indexing, analytical partitioning, distributed SQL, and Redis caching.',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Redis',
      'BigQuery',
      'Cloud Spanner',
      'Database Indexing',
      'Query Optimization',
      'Data Modeling',
    ],
    accent: 'amber',
  },
  {
    id: 'devops',
    title: 'DevOps & Infrastructure',
    shortTitle: 'DevOps & K8s',
    badge: 'CKA Certified',
    description: 'Container orchestration, autoscaling, rolling deployments, and automated CI/CD.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'CI/CD', 'Infrastructure Monitoring'],
    accent: 'emerald',
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & ML',
    shortTitle: 'Applied AI/ML',
    badge: 'Anomaly & ML',
    description: 'Time-series feature engineering, anomaly detection, and production inference.',
    skills: [
      'Scikit-learn',
      'TensorFlow',
      'Anomaly Detection',
      'Classification',
      'Feature Engineering',
      'Model Evaluation',
    ],
    accent: 'violet',
  },
  {
    id: 'testing',
    title: 'Testing & Reliability',
    shortTitle: 'Testing & QA',
    badge: '-30% Defects',
    description: 'Automated regression suites, API contract validation, and load verification.',
    skills: ['Pytest', 'JUnit', 'Integration Testing', 'API Testing', 'Load Testing', 'Automated Regression Testing'],
    accent: 'cyan',
  },
];

export const GOOGLE_EXPERIENCE_META = {
  company: 'Google',
  role: 'Senior Software Engineer',
  period: 'July 2016 – March 2022',
  duration: '5+ Years',
  location: 'California, USA',
  scope: '12 Engineering Teams · 150+ Cloud Services · 2M+ Daily Events',
};

export const GOOGLE_ACHIEVEMENTS: ExperienceAchievement[] = [
  {
    id: 'g-pubsub-pipeline',
    category: 'distributed',
    title: '2M/Day Event-Driven Ingestion Pipeline',
    metricBadge: '2M events/day · 99.9% delivery',
    impactLabel: 'Event Ingestion & Fault Tolerance',
    summary:
      'Engineered event-driven ingestion pipelines using Google Cloud Pub/Sub and Dataflow, implementing schema validation, message deduplication, retry mechanisms, and dead-letter queues to process 2 million infrastructure events daily with 99.9% successful message delivery.',
    architecturePattern: 'Pub/Sub → Schema Guard → Dataflow Deduplication → DLQ Recovery',
    technologies: ['Cloud Pub/Sub', 'Dataflow', 'Python', 'Schema Validation', 'DLQ'],
  },
  {
    id: 'g-api-optimization',
    category: 'fullstack',
    title: 'High-Throughput Python REST API Acceleration',
    metricBadge: '-42% p95 latency · +35% throughput',
    impactLabel: 'Backend Latency & Caching',
    summary:
      'Optimized Python REST APIs using Redis caching, connection pooling, request batching, and asynchronous execution, reducing p95 API latency by 42% and improving request throughput by 35%.',
    architecturePattern: 'Async FastAPI/Python → Connection Pool + Batching → Redis Read-Through',
    technologies: ['Python', 'Redis', 'Async Execution', 'Connection Pooling', 'REST APIs'],
  },
  {
    id: 'g-bigquery-opt',
    category: 'distributed',
    title: 'BigQuery Analytical Workflow Optimization',
    metricBadge: '-38% runtime · -32% data scans',
    impactLabel: 'Data Warehouse Efficiency',
    summary:
      'Optimized BigQuery analytical workflows using partitioned tables, SQL transformations, and reusable aggregation queries, reducing query execution time by 38% and unnecessary data scans by 32%.',
    architecturePattern: 'Time-Partitioned Tables → Pruned SQL Aggregations → Reusable Models',
    technologies: ['BigQuery', 'SQL', 'Partitioning', 'Data Modeling'],
  },
  {
    id: 'g-cloud-workflows',
    category: 'fullstack',
    title: 'Cloud Resource Management Workflows & Console Integration',
    metricBadge: '12 engineering teams supported',
    impactLabel: 'Full-Stack Platform Engineering',
    summary:
      'Developed Python backend services and React/TypeScript interfaces for cloud resource management workflows, integrating Google Cloud Console APIs to support resource configuration, service monitoring, and operational management across 12 engineering teams.',
    architecturePattern: 'React + TypeScript Console → Python Control Plane → GCP Console APIs',
    technologies: ['Python', 'React', 'TypeScript', 'GCP Console APIs'],
  },
  {
    id: 'g-monitoring-dashboards',
    category: 'fullstack',
    title: 'Real-Time Observability Dashboards Across 150+ Services',
    metricBadge: '150+ cloud services monitored',
    impactLabel: 'Real-Time Telemetry UI',
    summary:
      'Developed React and TypeScript monitoring dashboards integrating Cloud Monitoring and Cloud Logging APIs, providing real-time visibility into service health, error trends, and resource utilization across 150+ cloud services.',
    architecturePattern: 'Cloud Monitoring & Logging APIs → Aggregated Metrics → React/TS Dashboards',
    technologies: ['React', 'TypeScript', 'Cloud Monitoring', 'Cloud Logging'],
  },
  {
    id: 'g-async-workers',
    category: 'distributed',
    title: 'Idempotent Asynchronous Pub/Sub Processing Workers',
    metricBadge: '-45% duplicate processing',
    impactLabel: 'Concurrency & Idempotency',
    summary:
      'Built Python-based asynchronous processing workers using Cloud Pub/Sub, implementing controlled concurrency, exponential backoff, idempotent execution, and failure recovery to reduce duplicate processing by 45%.',
    architecturePattern: 'Pub/Sub Pull Worker → Controlled Semaphore → Idempotency Key → Exponential Backoff',
    technologies: ['Python', 'Cloud Pub/Sub', 'Async Workers', 'Idempotency', 'Backoff'],
  },
  {
    id: 'g-gke-availability',
    category: 'distributed',
    title: 'GKE Container Orchestration & Zero-Downtime Rollouts',
    metricBadge: '99.9% application availability',
    impactLabel: 'Kubernetes & Production Reliability',
    summary:
      'Deployed containerized Python applications on Google Kubernetes Engine using Docker, configuring readiness probes, horizontal pod autoscaling, and rolling deployments to achieve 99.9% application availability.',
    architecturePattern: 'Docker Multi-Stage → GKE HPA + Readiness Probes → Rolling Update Strategy',
    technologies: ['GKE', 'Docker', 'Kubernetes', 'HPA', 'Python'],
  },
  {
    id: 'g-iam-rbac',
    category: 'fullstack',
    title: 'Resource-Level Cloud IAM & Configuration Audit Trails',
    metricBadge: '20 workflows governed · Full audit',
    impactLabel: 'Cloud Security & Governance',
    summary:
      'Implemented resource-level authorization using Google Cloud IAM, enforcing role-based access controls across 20 application workflows and maintaining audit records for sensitive configuration changes.',
    architecturePattern: 'Policy Enforcement Point → Google Cloud IAM RBAC → Immutable Audit Log',
    technologies: ['Google Cloud IAM', 'RBAC', 'Audit Logging', 'Python'],
  },
  {
    id: 'g-anomaly-ml',
    category: 'ml-reliability',
    title: 'Applied ML Infrastructure Anomaly Detection Prototype',
    metricBadge: '87% precision on incidents',
    impactLabel: 'Applied Machine Learning',
    summary:
      'Prototyped an anomaly detection model using Python and Scikit-learn, evaluating historical cloud utilization metrics against operational incidents and achieving 87% precision in identifying anomalous resource behavior.',
    architecturePattern: 'Historical Cloud Metrics → Feature Windows → Scikit-learn Anomaly Classifier',
    technologies: ['Python', 'Scikit-learn', 'Anomaly Detection', 'Feature Engineering'],
  },
  {
    id: 'g-ci-quality',
    category: 'ml-reliability',
    title: 'Pytest Automation & CI/CD Release Quality Gates',
    metricBadge: '-30% recurring prod defects',
    impactLabel: 'Testing & Engineering Velocity',
    summary:
      'Strengthened service reliability through Pytest automation, API integration testing, and CI/CD quality gates, reducing recurring production defects by 30%.',
    architecturePattern: 'Pytest Unit + API Integration Suites → Automated CI/CD Quality Gates',
    technologies: ['Pytest', 'API Integration Testing', 'CI/CD', 'Regression Automation'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'observability-platform',
    number: '01',
    title: 'Cloud Infrastructure Observability & Management Platform',
    shortTitle: 'Cloud Observability Platform',
    subtitle: 'Full-stack telemetry control plane for infrastructure event investigation & resource management',
    category: 'Full-Stack Cloud Operations',
    featuredMetric: 'Real-Time',
    featuredMetricLabel: '150+ Service Health & Alerting Plane',
    accent: 'blue',
    labType: 'observability',
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Google Cloud Pub/Sub',
      'Dataflow (Apache Beam)',
      'BigQuery',
      'Cloud Monitoring',
      'Cloud Logging',
      'Redis',
      'Docker',
      'GKE',
      'Pytest',
      'GitHub Actions',
    ],
    summary:
      'Full-stack cloud operations platform powered by FastAPI, React, TypeScript, and GCP streaming pipelines so engineers can monitor service health, correlate infrastructure events, and manage configurations in one console.',
    highlights: [
      'Designed and developed a full-stack cloud operations platform using FastAPI and React, enabling engineers to monitor resource health, investigate infrastructure events, and manage cloud service configurations.',
      'Built event ingestion pipelines using Pub/Sub and Dataflow to process infrastructure events, applying schema validation, event enrichment, deduplication, and failure handling.',
      'Developed REST APIs to aggregate service metrics from Cloud Monitoring and Cloud Logging, using Redis caching to improve dashboard response times.',
      'Implemented interactive React dashboards with TypeScript and Redux Toolkit, providing filtering, historical trends, service-level views, and operational alerts.',
      'Deployed containerized services on GKE using Docker, configuring Kubernetes health checks, horizontal pod autoscaling, and rolling deployments.',
      'Added Pytest-based unit and integration tests and automated build and deployment workflows through CI/CD pipelines.',
    ],
    engineeringDecisions: [
      {
        decision: 'Redis Read-Through Cache for Metric Aggregation',
        rationale:
          'Cloud Monitoring & Logging fan-out queries across dozens of services create latency spikes under concurrent dashboard loads; short-TTL Redis caching keeps p95 API responses snappy without stale operational views.',
      },
      {
        decision: 'Dataflow Stream Enrichment + Deduplication Before BigQuery',
        rationale:
          'At-least-once Pub/Sub delivery can emit duplicate infra alerts; deterministic event IDs in Apache Beam prevent noisy duplicate incidents from reaching engineers.',
      },
      {
        decision: 'Redux Toolkit Normalized Entity Slices',
        rationale:
          'Normalized service state prevents expensive full-tree re-renders when live alerts stream into multi-panel React observability views.',
      },
    ],
    architectureNodes: [
      {
        id: 'obs-ingest',
        label: 'Infra Telemetry Stream',
        sublabel: 'Cloud Pub/Sub',
        tech: 'Pub/Sub + Schema Guard',
        layer: 'ingest',
        detail: 'Ingests raw cloud resource events, heartbeat logs, and state transitions with dead-letter fallback.',
        slaMetric: 'At-least-once ingest',
      },
      {
        id: 'obs-process',
        label: 'Beam Stream Processor',
        sublabel: 'Cloud Dataflow',
        tech: 'Apache Beam (Python)',
        layer: 'process',
        detail: 'Validates schemas, enriches service metadata, deduplicates bursts, and routes malformed payloads.',
        slaMetric: 'Windowed deduplication',
      },
      {
        id: 'obs-store',
        label: 'Hot Cache & Warehouse',
        sublabel: 'Redis + BigQuery',
        tech: 'Redis / BigQuery / Monitoring',
        layer: 'store',
        detail: 'Sub-second service metrics served from Redis alongside historical BigQuery & Cloud Logging archives.',
        slaMetric: 'Sub-50ms cache hit',
      },
      {
        id: 'obs-serve',
        label: 'FastAPI + React Console',
        sublabel: 'GKE Autoscale',
        tech: 'FastAPI · React · TS · Redux',
        layer: 'serve',
        detail: 'Containerized on GKE with HPA, readiness probes, and Redux Toolkit real-time alert filtering.',
        slaMetric: 'Zero-downtime rollouts',
      },
    ],
  },
  {
    id: 'distributed-task-system',
    number: '02',
    title: 'Distributed Task Processing & Workflow Orchestration System',
    shortTitle: 'Distributed Task Orchestrator',
    subtitle: 'Idempotent Celery + FastAPI asynchronous execution engine with priority queues & observability',
    category: 'Distributed Systems',
    featuredMetric: 'Idempotent',
    featuredMetricLabel: 'Zero-Duplicate Retry & DLQ Engine',
    accent: 'emerald',
    labType: 'tasks',
    techStack: [
      'Python',
      'FastAPI',
      'Celery',
      'Redis',
      'PostgreSQL',
      'Google Cloud Pub/Sub',
      'Cloud SQL',
      'Docker',
      'Kubernetes',
      'SQLAlchemy',
      'Alembic',
      'Pytest',
      'Prometheus',
      'Grafana',
    ],
    summary:
      'Resilient distributed task execution platform built with FastAPI, Celery, Redis, and PostgreSQL to orchestrate prioritized multi-step workflows with idempotent safeguards and full Prometheus/Grafana telemetry.',
    highlights: [
      'Developed a distributed task processing platform using Python and Celery to execute asynchronous jobs across multiple worker instances.',
      'Designed REST APIs with FastAPI to submit jobs, retrieve execution status, manage priorities, and support workflow-level operations.',
      'Implemented Redis-backed task queues, retry policies, exponential backoff, execution timeouts, and dead-letter handling for failed tasks.',
      'Used PostgreSQL and SQLAlchemy to maintain job metadata, execution history, workflow dependencies, and processing status.',
      'Implemented idempotent task execution and database-level safeguards to prevent duplicate processing during retries and worker failures.',
      'Containerized API and worker services using Docker and deployed them on Kubernetes with configurable worker concurrency and horizontal scaling.',
      'Integrated Prometheus metrics and Grafana dashboards to monitor queue depth, worker utilization, task execution time, and failure rates.',
    ],
    engineeringDecisions: [
      {
        decision: 'Database-Level Idempotency Keys + Transactional Outbox',
        rationale:
          'Network partitions or worker SIGKILLs can trigger Celery redelivery; unique constraint locks in PostgreSQL ensure side effects run strictly once.',
      },
      {
        decision: 'Exponential Backoff with Jitter + Dedicated DLQ',
        rationale:
          'Prevents thundering-herd retries against downstream APIs while isolating poison pills for operator inspection and replay.',
      },
      {
        decision: 'Priority-Separated Redis Queues & K8s Worker Pools',
        rationale:
          'Latency-sensitive tasks are isolated from heavy batch workloads, allowing independent horizontal worker scaling via Kubernetes.',
      },
    ],
    architectureNodes: [
      {
        id: 'task-ingest',
        label: 'FastAPI Control Plane',
        sublabel: 'Job Submission & Priority',
        tech: 'FastAPI + Pydantic',
        layer: 'ingest',
        detail: 'Validates DAG dependencies, assigns idempotency tokens, and routes jobs by priority tier.',
        slaMetric: 'Strict schema contract',
      },
      {
        id: 'task-broker',
        label: 'Priority Broker & Pub/Sub',
        sublabel: 'Redis + Cloud Pub/Sub',
        tech: 'Celery · Redis Queues',
        layer: 'process',
        detail: 'Dispatches tasks across distributed Celery worker pools with configurable concurrency & timeouts.',
        slaMetric: 'Exponential backoff',
      },
      {
        id: 'task-state',
        label: 'State & Dependency Store',
        sublabel: 'Cloud SQL (PostgreSQL)',
        tech: 'SQLAlchemy · Alembic',
        layer: 'store',
        detail: 'Persists workflow DAG states, execution history, and unique idempotency locks against duplicates.',
        slaMetric: 'ACID state integrity',
      },
      {
        id: 'task-obs',
        label: 'Worker Telemetry & DLQ',
        sublabel: 'Prometheus + Grafana',
        tech: 'Kubernetes · Grafana',
        layer: 'serve',
        detail: 'Tracks queue depth, worker saturation, task duration histograms, and dead-letter replay alerts.',
        slaMetric: 'Live queue SLA',
      },
    ],
  },
  {
    id: 'realtime-data-platform',
    number: '03',
    title: 'Real-Time Data Ingestion & Analytics Platform',
    shortTitle: 'Streaming Analytics Platform',
    subtitle: 'Streaming + batch Apache Beam, Dataflow, Airflow, dbt & BigQuery lakehouse architecture',
    category: 'Data Engineering & Lakehouse',
    featuredMetric: 'Streaming + Batch',
    featuredMetricLabel: 'Partitioned BigQuery & dbt Models',
    accent: 'cyan',
    labType: 'pipeline',
    techStack: [
      'Python',
      'Apache Beam',
      'Google Cloud Pub/Sub',
      'Dataflow',
      'BigQuery',
      'Cloud Storage',
      'Cloud Composer (Apache Airflow)',
      'dbt',
      'SQL',
      'Docker',
      'Pytest',
    ],
    summary:
      'Unified cloud-native streaming and batch analytics pipeline ingesting high-volume events through Pub/Sub and Dataflow into partitioned BigQuery tables orchestrated by Cloud Composer and dbt.',
    highlights: [
      'Designed a cloud-native data pipeline to ingest high-volume application and infrastructure events through Google Cloud Pub/Sub.',
      'Developed Apache Beam transformations in Python to perform data cleansing, schema validation, enrichment, deduplication, and event aggregation.',
      'Implemented Dataflow streaming and batch processing jobs to transform incoming events and load structured datasets into BigQuery.',
      'Designed partitioned and clustered BigQuery tables to support analytical queries, historical reporting, and time-based aggregations.',
      'Used Cloud Composer and Apache Airflow to orchestrate scheduled workflows, manage dependencies, and recover failed pipeline executions.',
      'Implemented data quality checks for null values, schema inconsistencies, duplicate records, and unexpected volume fluctuations.',
      'Developed reusable SQL transformations and dbt models to maintain analytical datasets and simplify downstream reporting.',
    ],
    engineeringDecisions: [
      {
        decision: 'Date Partitioning + High-Cardinality Clustering in BigQuery',
        rationale:
          'Time-partitioned and service-clustered schemas prune irrelevant partitions automatically, cutting scan bytes and accelerating dashboard aggregations.',
      },
      {
        decision: 'Unified Beam Codebase Across Streaming & Batch Backfills',
        rationale:
          'Writing transforms once in Python Apache Beam eliminates logic drift between real-time Dataflow streaming and historical GCS backfill jobs.',
      },
      {
        decision: 'Automated Quality Gates in Airflow + dbt Tests',
        rationale:
          'Pre-publish checks catch null spikes, schema drift, and volume anomalies before dirty metrics corrupt downstream reporting marts.',
      },
    ],
    architectureNodes: [
      {
        id: 'data-ingest',
        label: 'Event Bus & Landing Zone',
        sublabel: 'Pub/Sub + GCS',
        tech: 'Cloud Pub/Sub · GCS',
        layer: 'ingest',
        detail: 'Captures high-volume application & infra streams alongside raw immutable GCS audit archives.',
        slaMetric: 'Zero data loss archive',
      },
      {
        id: 'data-beam',
        label: 'Beam ETL & Cleansing',
        sublabel: 'Cloud Dataflow',
        tech: 'Python Apache Beam',
        layer: 'process',
        detail: 'Performs schema validation, field enrichment, watermarked aggregation, and deduplication.',
        slaMetric: 'Quality-gated streams',
      },
      {
        id: 'data-bq',
        label: 'Partitioned Warehouse',
        sublabel: 'BigQuery + dbt',
        tech: 'BigQuery · dbt · SQL',
        layer: 'store',
        detail: 'Stores partitioned & clustered core tables transformed into curated analytical dbt marts.',
        slaMetric: 'Pruned query scans',
      },
      {
        id: 'data-orch',
        label: 'Workflow Orchestrator',
        sublabel: 'Cloud Composer',
        tech: 'Apache Airflow · Pytest',
        layer: 'serve',
        detail: 'Schedules DAG dependencies, volume anomaly checks, automated backfills, and failure recovery.',
        slaMetric: 'Self-healing DAGs',
      },
    ],
  },
  {
    id: 'ml-anomaly-detection',
    number: '04',
    title: 'Machine Learning-Based Infrastructure Anomaly Detection',
    shortTitle: 'ML Anomaly Detection Engine',
    subtitle: 'Isolation Forest & XGBoost telemetry scoring service on BigQuery, Vertex AI & FastAPI',
    category: 'Applied AI & MLOps',
    featuredMetric: '87% Precision',
    featuredMetricLabel: 'Isolation Forest + XGBoost Scoring',
    accent: 'violet',
    labType: 'anomaly',
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Isolation Forest',
      'XGBoost',
      'BigQuery',
      'FastAPI',
      'Google Cloud Storage',
      'Vertex AI',
      'Docker',
      'MLflow',
      'Pytest',
    ],
    summary:
      'End-to-end applied ML pipeline combining rolling time-window feature engineering, Isolation Forest & XGBoost anomaly models, MLflow experiment tracking, and a containerized FastAPI inference service.',
    highlights: [
      'Developed a machine learning pipeline to identify abnormal infrastructure behavior using historical CPU utilization, memory consumption, request volume, and service latency metrics.',
      'Used Pandas and NumPy for data preprocessing, missing-value handling, feature engineering, and time-window-based aggregation.',
      'Evaluated Isolation Forest and XGBoost models to identify anomalous resource usage patterns and distinguish operational incidents from normal workload fluctuations.',
      'Built model evaluation workflows using precision, recall, F1-score, and confusion matrices to assess detection quality.',
      'Developed FastAPI endpoints to expose model predictions and anomaly scores to downstream monitoring applications.',
      'Integrated BigQuery for historical metric retrieval and Cloud Storage for storing model artifacts and training datasets.',
      'Containerized the inference service using Docker and deployed it as a cloud-hosted service, with model experiments and versions tracked through MLflow.',
    ],
    engineeringDecisions: [
      {
        decision: 'Dual Unsupervised + Supervised Evaluation (Isolation Forest + XGBoost)',
        rationale:
          'Isolation Forest catches novel zero-day resource spikes without labels, while XGBoost refines precision against known historical incident signatures.',
      },
      {
        decision: 'Precision-Focused Alert Calibration',
        rationale:
          'On-call fatigue destroys trust in ML alerting; optimizing rolling window thresholds and F1 trade-offs keeps false positives minimal during organic traffic bursts.',
      },
      {
        decision: 'MLflow Registry + GCS Immutable Model Artifacts',
        rationale:
          'Reproducible dataset snapshots, feature schemas, and model versions allow deterministic rollback of the FastAPI inference container.',
      },
    ],
    architectureNodes: [
      {
        id: 'ml-bq',
        label: 'Historical Telemetry',
        sublabel: 'BigQuery + GCS',
        tech: 'BigQuery · Cloud Storage',
        layer: 'ingest',
        detail: 'Extracts historical CPU, memory, RPS, and latency series into reproducible training snapshots.',
        slaMetric: 'Multi-metric windows',
      },
      {
        id: 'ml-feat',
        label: 'Feature Engineering',
        sublabel: 'Pandas & NumPy',
        tech: 'Rolling Windows · Imputation',
        layer: 'process',
        detail: 'Computes rolling z-scores, rate-of-change deltas, missing-value imputation, and seasonality lags.',
        slaMetric: 'Deterministic transforms',
      },
      {
        id: 'ml-train',
        label: 'Model Training & Tracking',
        sublabel: 'Vertex AI + MLflow',
        tech: 'Isolation Forest · XGBoost',
        layer: 'store',
        detail: 'Benchmarks precision, recall, F1, and confusion matrices with artifact lineage in MLflow & GCS.',
        slaMetric: 'Versioned registry',
      },
      {
        id: 'ml-serve',
        label: 'FastAPI Scoring API',
        sublabel: 'Dockerized Inference',
        tech: 'FastAPI · Docker · Pytest',
        layer: 'serve',
        detail: 'Exposes real-time anomaly probabilities and severity classifications to monitoring consumers.',
        slaMetric: 'Low-latency inference',
      },
    ],
  },
  {
    id: 'service-config-portal',
    number: '05',
    title: 'Full-Stack Service Configuration & Access Management Portal',
    shortTitle: 'IAM & Config Portal',
    subtitle: 'Django REST + React/Redux governance portal with OAuth 2.0, GCP IAM RBAC & audit logging',
    category: 'Security & Governance Platform',
    featuredMetric: 'OAuth 2.0 + IAM',
    featuredMetricLabel: 'Role-Based Access & Full Audit Trail',
    accent: 'amber',
    labType: 'iam',
    techStack: [
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'PostgreSQL',
      'Redis',
      'Google Cloud IAM',
      'OAuth 2.0',
      'Docker',
      'GKE',
      'Pytest',
      'Jest',
    ],
    summary:
      'Enterprise service configuration and access governance portal combining Django REST Framework, React/TypeScript, OAuth 2.0 + Cloud IAM RBAC, Redis metadata caching, and full mutation audit trails.',
    highlights: [
      'Developed a full-stack service management portal using Django REST Framework and React, allowing engineering teams to configure application resources and manage operational workflows.',
      'Designed REST endpoints for resource creation, configuration updates, access requests, audit history, and service-level administration.',
      'Implemented authentication and authorization using OAuth 2.0 and role-based access control, integrating resource permissions with Google Cloud IAM.',
      'Built reusable React components and Redux Toolkit state management for configuration forms, searchable resource tables, and workflow status tracking.',
      'Used PostgreSQL for persistent configuration and audit data, with Redis caching for frequently accessed resource metadata.',
      'Implemented server-side validation, structured exception handling, and audit logging for sensitive configuration changes.',
      'Added automated API tests using Pytest and frontend component tests using Jest, integrating both into CI/CD workflows.',
    ],
    engineeringDecisions: [
      {
        decision: 'Dual Policy Enforcement (DRF Permissions + Google Cloud IAM)',
        rationale:
          'Application-layer RBAC combined with native GCP IAM guarantees least-privilege parity across both the React portal and direct cloud infrastructure.',
      },
      {
        decision: 'Atomic Configuration Mutations + Diff Audit Records',
        rationale:
          'Every resource update writes an immutable before/after JSON diff and actor identity inside the same PostgreSQL transaction.',
      },
      {
        decision: 'Full-Stack Quality Gates (Pytest + Jest)',
        rationale:
          'Automated backend permission tests and React component tests block privilege-escalation regressions before GKE deployment.',
      },
    ],
    architectureNodes: [
      {
        id: 'iam-ui',
        label: 'React Governance Console',
        sublabel: 'TypeScript + Redux Toolkit',
        tech: 'React · TS · Jest',
        layer: 'ingest',
        detail: 'Searchable service catalogs, schema-validated config editors, and access approval workflows.',
        slaMetric: 'Typed form validation',
      },
      {
        id: 'iam-auth',
        label: 'OAuth 2.0 + Cloud IAM',
        sublabel: 'RBAC Enforcement',
        tech: 'OAuth 2.0 · GCP IAM',
        layer: 'process',
        detail: 'Verifies token scopes and evaluates resource-level IAM policies prior to state mutations.',
        slaMetric: 'Least-privilege RBAC',
      },
      {
        id: 'iam-api',
        label: 'Django REST Control API',
        sublabel: 'Validation & Exceptions',
        tech: 'Django · DRF · Pytest',
        layer: 'store',
        detail: 'Handles configuration updates, workflow transitions, structured errors, and atomic audit logs.',
        slaMetric: '100% mutation audited',
      },
      {
        id: 'iam-db',
        label: 'PostgreSQL + Redis Cache',
        sublabel: 'Persistent & Fast Reads',
        tech: 'PostgreSQL · Redis · GKE',
        layer: 'serve',
        detail: 'Stores durable config/audit histories in PostgreSQL with Redis hot-caching on GKE.',
        slaMetric: 'Sub-20ms metadata read',
      },
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Master of Science in Computer Science',
    institution: 'California State University, Sacramento',
    gpa: '3.8 / 4.0',
    focus: 'Distributed Systems, Algorithms, Software Architecture & Applied Machine Learning',
  },
  {
    degree: "Bachelor's of Technology in Computer Science",
    institution: 'Dr. Sagunthala R&D Institute of Science and Technology',
    gpa: '3.8 / 4.0',
    focus: 'Computer Science Foundations, Data Structures, Operating Systems & Databases',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'gcp-pcd',
    title: 'Google Cloud Professional Cloud Developer',
    issuer: 'Google Cloud',
    shortIssuer: 'GCP',
    domain: 'Cloud-Native Architecture & GCP Services',
    accent: 'blue',
  },
  {
    id: 'cka',
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'Cloud Native Computing Foundation',
    shortIssuer: 'CNCF',
    domain: 'Cluster Operations, Scheduling & Security',
    accent: 'cyan',
  },
  {
    id: 'aws-ml',
    title: 'AWS ML Engineer Associate',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    domain: 'Applied ML Pipelines & Model Deployment',
    accent: 'violet',
  },
  {
    id: 'aws-dev',
    title: 'AWS Certified Developer - Associate',
    issuer: 'Amazon Web Services',
    shortIssuer: 'AWS',
    domain: 'Serverless, APIs & Cloud CI/CD',
    accent: 'amber',
  },
];
