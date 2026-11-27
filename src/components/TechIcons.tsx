import React from 'react';
import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Lock,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';

interface IconProps {
  className?: string;
}

export const GoogleLogo: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const GcpLogo: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#EA4335"
      d="M15.6 8.3l2.6-2.6.2-1.1A8.7 8.7 0 0 0 4.6 9.8l1-.3 3.4-.6.3-.3A5.3 5.3 0 0 1 15.6 8.3Z"
    />
    <path
      fill="#4285F4"
      d="M21.4 10.6a8.7 8.7 0 0 0-2.6-4.9l-2.6 2.6a5.3 5.3 0 0 1 1.9 4.2v.6a2.8 2.8 0 0 1 0 5.6h-5.6l-.5.6v3.3l.5.5h5.6a6.2 6.2 0 0 0 3.3-11.5Z"
    />
    <path
      fill="#34A853"
      d="M6.9 22.1h5.6v-3.4H6.9a2.8 2.8 0 0 1-1.2-.3l-.8.3-2.6 2.6-.2.7c1.4 1 3.1 1.6 4.8 1.6Z"
    />
    <path
      fill="#FBBC05"
      d="M6.9 9.7a6.2 6.2 0 0 0-4.8 10.1l2.7-2.7a2.8 2.8 0 1 1 3.7-3.7l2.7-2.7a6.2 6.2 0 0 0-4.3-1Z"
    />
  </svg>
);

export const PythonIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#3776AB"
      d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.3v.6H5.9S3 6.4 3 10.9c0 4.5 2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.4S16.5 2 11.9 2Zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
    />
    <path
      fill="#FFD43B"
      d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1H12v-.6h6.1s2.9.3 2.9-4.2c0-4.5-2.5-4.3-2.5-4.3H17v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v3.9S7.5 22 12.1 22Zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
    />
  </svg>
);

export const TypeScriptIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
    <path
      fill="#FFFFFF"
      d="M11.2 12.6H9v6.2H7.2v-6.2H5v-1.5h6.2v1.5Zm1.1 4.6c.4.3 1.1.5 1.8.5.8 0 1.3-.3 1.3-.8s-.4-.7-1.4-1c-1.3-.4-2.1-1-2.1-2.2 0-1.3 1-2.2 2.7-2.2.8 0 1.5.2 2 .4l-.4 1.4c-.4-.2-.9-.4-1.5-.4s-1.1.3-1.1.7c0 .5.4.7 1.5 1 1.4.5 2.1 1.1 2.1 2.3 0 1.3-1 2.3-3 2.3-.9 0-1.8-.2-2.3-.6l.4-1.4Z"
    />
  </svg>
);

export const JavaScriptIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
    <path
      fill="#18181B"
      d="M11.1 17.6c0 1.4-.8 2.1-2.1 2.1-.7 0-1.3-.2-1.7-.5l.6-1.3c.3.2.6.4 1 .4.5 0 .7-.2.7-.8v-5.2h1.5v5.3Zm1.5.1c.4.3 1.1.5 1.8.5.8 0 1.2-.3 1.2-.7s-.3-.6-1.3-1c-1.2-.4-2-1-2-2.1 0-1.2 1-2.1 2.6-2.1.8 0 1.4.2 1.9.4l-.4 1.3c-.4-.2-.9-.3-1.4-.3s-1 .2-1 .6.4.6 1.4 1c1.3.4 2 1 2 2.2 0 1.2-1 2.2-2.8 2.2-.9 0-1.7-.2-2.2-.5l.2-1.5Z"
    />
  </svg>
);

export const ReactIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="2.1" fill="#38BDF8" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#38BDF8" strokeWidth="1.4" />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="3.8"
      stroke="#38BDF8"
      strokeWidth="1.4"
      transform="rotate(60 12 12)"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="3.8"
      stroke="#38BDF8"
      strokeWidth="1.4"
      transform="rotate(120 12 12)"
    />
  </svg>
);

export const FastApiIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#059669" />
    <path fill="#FFFFFF" d="M13 5.5 7.5 13h4l-1 5.5L16.5 11h-4l.5-5.5Z" />
  </svg>
);

export const DjangoIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="4" fill="#092E20" />
    <path
      fill="#44B78B"
      d="M11 6.5h2v8.2c-1 .2-1.8.3-2.7.3-2.5 0-3.8-1.1-3.8-3.3 0-2.1 1.4-3.4 3.5-3.4.3 0 .6 0 1 .1V6.5Zm0 3.3c-.2-.1-.5-.1-.8-.1-1.1 0-1.7.7-1.7 1.9 0 1.2.6 1.8 1.7 1.8.3 0 .5 0 .8-.1V9.8Zm3.6-1.4h2v5.8c0 2-.1 3-.7 3.7-.5.6-1.2 1-2.5 1.3l-.5-1.5c1-.3 1.4-.6 1.6-1 .2-.4.3-.9.3-2.1V8.4Zm0-1.9h2v1.4h-2V6.5Z"
    />
  </svg>
);

export const KubernetesIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <polygon
      points="12,2 20.5,6.8 20.5,17.2 12,22 3.5,17.2 3.5,6.8"
      fill="#326CE5"
    />
    <circle cx="12" cy="12" r="3.6" stroke="#FFFFFF" strokeWidth="1.5" />
    <path
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
      d="M12 5v3.4M12 15.6V19M5.9 8.5l2.9 1.7M15.2 13.8l2.9 1.7M18.1 8.5l-2.9 1.7M8.8 13.8l-2.9 1.7"
    />
  </svg>
);

export const DockerIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#2496ED"
      d="M13 6h2.2v2.1H13V6Zm-2.7 0h2.2v2.1h-2.2V6Zm-2.7 2.5h2.2v2.1H7.6V8.5Zm2.7 0h2.2v2.1h-2.2V8.5Zm2.7 0h2.2v2.1H13V8.5Zm-8.1 2.5h2.2v2.1H4.9V11Zm2.7 0h2.2v2.1H7.6V11Zm2.7 0h2.2v2.1h-2.2V11Zm2.7 0h2.2v2.1H13V11Zm8.1.9c-.4-.3-1.4-.4-2.1-.2-.1-.9-.7-1.6-1.4-2.1l-.3-.2-.2.3c-.4.6-.5 1.5-.2 2.2-.3.2-.8.4-1.5.4H2.3l-.1.6c-.2 1.8.3 3.6 1.5 4.9 1.3 1.4 3.2 2 5.6 2 5.3 0 9.2-2.4 11-6.9.7 0 2.2.1 3-1.4l.1-.3-.3-.3Z"
    />
  </svg>
);

export const PostgresIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      fill="#336791"
      d="M17.3 4.3c-1.8-.8-3.6-.3-4.6.4-.8-.6-2.8-1.3-5.1-.4C4.8 5.4 3.5 8.6 4.6 12.1c.8 2.6 2.8 4.4 4.2 4.7.3.1.5 0 .6-.2l.5-2.1c.1-.3 0-.6-.2-.8-.8-.7-1.4-1.9-1.5-3.4-.1-1.6.5-3 1.7-3.6 1-.5 2.2-.3 2.8.2.5.4.8 1 .8 1.6v8.2c0 1.4.8 2.5 2 2.8 1.3.3 2.3-.5 2.5-1.7.1-.6-.2-1.2-.6-1.5v-1.7c1.6-.6 2.9-2.2 3.2-4.6.3-2.9-1-4.8-3.3-5.7Z"
    />
    <circle cx="9.6" cy="9.4" r="0.8" fill="#FFFFFF" />
    <circle cx="15.2" cy="9.4" r="0.8" fill="#FFFFFF" />
  </svg>
);

export const RedisIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#D82C20" d="M12 16.2 3.5 12.5v3L12 19.2l8.5-3.7v-3L12 16.2Z" />
    <path fill="#EF4444" d="M12 12.6 3.5 8.9v2.8L12 15.4l8.5-3.7V8.9L12 12.6Z" />
    <path fill="#F87171" d="M12 4.5 3.5 8.2 12 11.9l8.5-3.7L12 4.5Z" />
  </svg>
);

export const AwsIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M7.3 12.5c0 .4 0 .7.1.9l.2.5v.2l-.7.5h-.2l-.4-.5-.2-.5c-.7.8-1.5 1.1-2.5 1.1-.7 0-1.3-.2-1.8-.6s-.7-1-.7-1.7c0-.7.3-1.3.8-1.8.6-.4 1.3-.7 2.3-.7h1.2v-.6c0-.6-.1-1-.4-1.2-.2-.2-.6-.3-1.2-.3-.6 0-1.2.1-1.9.4h-.2l-.2-.7v-.3l.3-.2c.7-.3 1.4-.5 2.2-.5 1 0 1.7.2 2.2.7.5.5.7 1.2.7 2.2v3.3Zm-3.1 1.1c.5 0 .9-.2 1.3-.5.3-.3.5-.8.5-1.3v-.5H5c-1.4 0-2 .4-2 1.3 0 .4.1.6.3.8.2.1.5.2.9.2Zm6.5 1.1-.3-.2-.1-.2-1.8-6v-.3h1l.3.1.1.2 1.3 5 1.2-5 .1-.2.2-.1h.9l.2.1.1.2 1.2 5 1.3-5 .1-.2.3-.1h.9l.1.1v.2l-1.9 6-.1.2-.3.2h-.9l-.2-.1-.1-.2-1.2-4.8-1.1 4.8-.1.2-.2.1h-.9Zm9.8.1c-.7 0-1.4-.1-2-.4l-.2-.2v-.8l.2-.2h.2c.6.3 1.2.4 1.8.4.5 0 .9-.1 1.1-.2.3-.2.4-.4.4-.7 0-.3-.1-.5-.3-.7-.2-.1-.5-.3-1.1-.5-.7-.2-1.2-.5-1.5-.8-.3-.3-.4-.7-.4-1.2 0-.6.3-1.1.8-1.5s1.1-.6 1.9-.6c.6 0 1.2.1 1.7.3l.2.2v.7l-.2.2h-.2c-.5-.2-1-.3-1.5-.3s-.8.1-1 .2c-.2.2-.3.4-.3.6s.1.4.3.6c.2.2.6.3 1.2.5.7.2 1.2.5 1.5.8.3.3.4.7.4 1.2 0 .7-.3 1.2-.8 1.6-.6.5-1.3.7-2.2.7Z"
    />
    <path
      stroke="#FF9900"
      strokeWidth="1.7"
      strokeLinecap="round"
      d="M4.5 17.5c4.3 2.5 9.8 2.6 14.5.3"
    />
    <path
      fill="#FF9900"
      d="M19.8 17.1c-.4-.3-1.4-.2-1.9-.1-.2 0-.2.1-.1.2.9.2 1.3.4 1.4.7.1.3-.3 1.1-.6 1.5-.1.2 0 .3.2.2.8-.6 1.3-1.7 1-2.5Z"
    />
  </svg>
);

export const TensorFlowIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#FF6F00" d="M12.5 2.5 21 7.4v4.2l-5-2.9v2.6l2.6 1.5v3.7l-2.6-1.5v5.5l-3.5 2V2.5Z" />
    <path fill="#FFA000" d="M11.5 2.5 3 7.4v4.2l5-2.9v11.8l3.5 2V2.5Z" />
  </svg>
);

export const ScikitIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="9.5" cy="14" r="6" fill="#F89939" fillOpacity="0.9" />
    <circle cx="15.5" cy="10" r="4.5" fill="#3499CD" fillOpacity="0.9" />
  </svg>
);

export const AirflowIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#017CEE" d="M12 12 7 3.5A7 7 0 0 1 13.8 4L12 12Z" />
    <path fill="#00ADEE" d="M12 12 20.5 7A7 7 0 0 1 20 13.8L12 12Z" />
    <path fill="#10B981" d="M12 12 17 20.5a7 7 0 0 1-6.8-.5L12 12Z" />
    <path fill="#E43921" d="M12 12 3.5 17A7 7 0 0 1 4 10.2L12 12Z" />
    <circle cx="12" cy="12" r="1.8" fill="#FFFFFF" />
  </svg>
);

export const PrometheusIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#E6522C" />
    <path
      fill="#FFFFFF"
      d="M12 5.5c-.6 1.5-2.3 3-2.3 5 0 1.4.8 2.4 2.3 2.4s2.3-1 2.3-2.4c0-2-1.7-3.5-2.3-5ZM8.5 14.8h7v1.5h-7v-1.5Zm1.4 2.5h4.2v1.3H9.9v-1.3Z"
    />
  </svg>
);

export const GrafanaIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="#F46800" fillOpacity="0.16" />
    <circle cx="12" cy="12" r="5" fill="#F46800" />
    <circle cx="12" cy="12" r="2.2" fill="#FFF7ED" />
    <path
      stroke="#F46800"
      strokeWidth="2"
      strokeLinecap="round"
      d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
    />
  </svg>
);

export const PytestIcon: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="4" y="4" width="3.5" height="16" rx="1" fill="#009FE3" />
    <rect x="9" y="6" width="3.5" height="14" rx="1" fill="#8BC34A" />
    <rect x="14" y="9" width="3.5" height="11" rx="1" fill="#FFCA28" />
    <rect x="19" y="12" width="2.5" height="8" rx="1" fill="#EF5350" />
  </svg>
);

export const LinkedinBrandIcon: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

export const TechIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'h-4 w-4',
}) => {
  const n = name.toLowerCase();
  if (n.includes('python')) return <PythonIcon className={className} />;
  if (n.includes('typescript')) return <TypeScriptIcon className={className} />;
  if (n.includes('javascript')) return <JavaScriptIcon className={className} />;
  if (n.includes('react')) return <ReactIcon className={className} />;
  if (n.includes('fastapi')) return <FastApiIcon className={className} />;
  if (n.includes('django')) return <DjangoIcon className={className} />;
  if (n.includes('kubernetes') || n.includes('gke') || n.includes('cka'))
    return <KubernetesIcon className={className} />;
  if (n.includes('docker')) return <DockerIcon className={className} />;
  if (n.includes('postgres') || n.includes('cloud sql') || n.includes('sqlalchemy'))
    return <PostgresIcon className={className} />;
  if (n.includes('redis')) return <RedisIcon className={className} />;
  if (n.includes('gcp') || n.includes('google cloud') || n.includes('bigquery') || n.includes('pub/sub') || n.includes('dataflow') || n.includes('spanner') || n.includes('vertex') || n.includes('cloud storage') || n.includes('cloud logging') || n.includes('cloud monitoring'))
    return <GcpLogo className={className} />;
  if (n.includes('aws')) return <AwsIcon className={className} />;
  if (n.includes('tensorflow')) return <TensorFlowIcon className={className} />;
  if (n.includes('scikit') || n.includes('xgboost') || n.includes('isolation'))
    return <ScikitIcon className={className} />;
  if (n.includes('airflow') || n.includes('composer'))
    return <AirflowIcon className={className} />;
  if (n.includes('prometheus')) return <PrometheusIcon className={className} />;
  if (n.includes('grafana')) return <GrafanaIcon className={className} />;
  if (n.includes('pytest') || n.includes('jest') || n.includes('junit'))
    return <PytestIcon className={className} />;
  if (n.includes('celery')) return <Zap className={`${className} text-emerald-500`} />;
  if (n.includes('redux')) return <Workflow className={`${className} text-violet-500`} />;
  if (n.includes('beam')) return <Activity className={`${className} text-amber-500`} />;
  if (n.includes('oauth') || n.includes('iam'))
    return <Lock className={`${className} text-amber-500`} />;
  if (n.includes('git') || n.includes('ci/cd') || n.includes('jenkins') || n.includes('dbt'))
    return <GitBranch className={`${className} text-orange-500`} />;
  if (n.includes('sql') || n.includes('mysql') || n.includes('database') || n.includes('data modeling'))
    return <Database className={`${className} text-blue-500`} />;
  if (n.includes('mlflow') || n.includes('anomaly') || n.includes('pandas') || n.includes('numpy'))
    return <Sparkles className={`${className} text-violet-500`} />;
  if (n.includes('flask') || n.includes('api') || n.includes('microservices'))
    return <Server className={`${className} text-emerald-500`} />;
  if (n.includes('testing')) return <CheckCircle2 className={`${className} text-emerald-500`} />;
  if (n.includes('html') || n.includes('css') || n.includes('responsive'))
    return <Layers className={`${className} text-cyan-500`} />;
  if (n.includes('java')) return <Terminal className={`${className} text-orange-500`} />;
  return <Cpu className={`${className} text-zinc-400`} />;
};
