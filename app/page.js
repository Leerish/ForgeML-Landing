"use client";
import { useMemo, useState } from "react";
import { Activity, ArrowRight, BarChart3, Boxes, CheckCircle2, Cloud, Database, Gauge, GitBranch, Layers3, Search, ServerCog, ShieldCheck, Workflow, BrainCircuit, Upload, PackageCheck, Cpu, LineChart, Rocket, BellRing } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

export default function ForgeMLPlatformUI() {
  const [query, setQuery] = useState("");
  const [selectedStage, setSelectedStage] = useState("Production");

  const datasets = [
    { name: "credit_risk", version: "v002", rows: "1,000", status: "Validated", freshness: "2h ago" },
    { name: "churn_signals", version: "v014", rows: "48,203", status: "Validated", freshness: "Today" },
    { name: "fraud_events", version: "v006", rows: "219,441", status: "Pending", freshness: "5m ago" },
  ];

  const runs = [
    { id: "run_228de4", model: "credit_risk_lr", metric: "0.970", stage: "Production", dataset: "v002" },
    { id: "run_d5cfde", model: "credit_risk_lr", metric: "0.560", stage: "Rejected", dataset: "v002" },
    { id: "run_cbb272", model: "credit_risk_lr", metric: "0.950", stage: "Promoted", dataset: "v002" },
  ];

  const apiMetrics = [
    { label: "Requests", value: "2K+", icon: Activity },
    { label: "P95 Latency", value: "42ms", icon: Gauge },
    { label: "Error Rate", value: "0.3%", icon: BellRing },
    { label: "Model Version", value: "v1", icon: GitBranch },
  ];

  const pipeline = [
    { name: "Ingest", icon: Upload, status: "done" },
    { name: "Validate", icon: ShieldCheck, status: "done" },
    { name: "Version", icon: Boxes, status: "done" },
    { name: "Train", icon: BrainCircuit, status: "done" },
    { name: "Track", icon: LineChart, status: "done" },
    { name: "Promote", icon: PackageCheck, status: "active" },
    { name: "Serve", icon: Rocket, status: "idle" },
    { name: "Monitor", icon: BarChart3, status: "idle" },
  ];

  const features = [
    {
      icon: Workflow,
      title: "Orchestrated Pipelines",
      desc: "Manage ingestion, validation, training, and deployment workflows through reproducible platform flows.",
    },
    {
      icon: Database,
      title: "Versioned Data Assets",
      desc: "Track dataset lineage, storage, validation state, and freshness across every versioned asset.",
    },
    {
      icon: Layers3,
      title: "Experiment Tracking",
      desc: "Capture run metrics, artifacts, dataset versions, and production promotion decisions in one place.",
    },
    {
      icon: ServerCog,
      title: "Production Inference",
      desc: "Serve models through APIs with health checks, registry-aware loading, and performance monitoring.",
    },
  ];

  const filteredRuns = useMemo(() => {
    return runs.filter((run) => {
      const matchesQuery = [run.id, run.model, run.dataset, run.stage]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStage = selectedStage === "All" || run.stage === selectedStage;
      return matchesQuery && matchesStage;
    });
  }, [query, selectedStage]);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(34,211,238,0.18),transparent_24%),radial-gradient(circle_at_85%_12%,rgba(99,102,241,0.18),transparent_26%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.12),transparent_24%)]" />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 ring-1 ring-cyan-300/20">
              <Cpu className="h-5 w-5 text-cyan-200" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">ForgeML</div>
              <div className="text-xs text-slate-400">AI-Native MLOps Platform</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#overview" className="transition hover:text-white">Overview</a>
            <a href="#datasets" className="transition hover:text-white">Datasets</a>
            <a href="#registry" className="transition hover:text-white">Registry</a>
            <a href="#inference" className="transition hover:text-white">Inference</a>
            <a href="#monitoring" className="transition hover:text-white">Monitoring</a>
          </nav>

          <div className="flex items-center gap-3">
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-8">
        <section id="overview" className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Badge className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-cyan-200 hover:bg-cyan-400/10">
              End-to-End ML Lifecycle Management
            </Badge>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Build, promote, deploy, and monitor machine learning systems in one platform.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              ForgeML combines dataset operations, experiment tracking, registry decisions, inference APIs, and observability into a unified product experience for production ML teams.
            </p>

<div className="mt-8 flex flex-wrap gap-4">
  <Button
    className="rounded-2xl bg-white px-5 py-6 text-slate-950 hover:bg-slate-100"
    onClick={() => {
      document.getElementById("datasets")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    Explore Platform <ArrowRight className="ml-2 h-4 w-4" />
  </Button>

  <Button
    variant="outline"
    className="rounded-2xl border-white/15 bg-white/5 px-5 py-6 text-white hover:bg-white/10"
    onClick={() => {
      document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    View Architecture
  </Button>
</div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {apiMetrics.map(({ label, value, icon: Icon }) => (
                <Card key={label} className="rounded-[26px] border-white/10 bg-white/[0.03] text-white shadow-xl shadow-black/20">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wide text-slate-400">{label}</div>
                      <div className="mt-1 text-xl font-semibold">{value}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="rounded-[32px] border-white/10 bg-white/[0.04] text-white shadow-2xl shadow-cyan-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Cloud className="h-6 w-6 text-cyan-200" />
                  Production Workflow
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Current lifecycle status across data, training, promotion, and serving.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3">
                {pipeline.map((step, index) => {
                  const Icon = step.icon;
                  const active = step.status === "active";
                  const done = step.status === "done";
                  return (
                    <div
                      key={step.name}
                      className={`flex items-center gap-4 rounded-2xl border px-4 py-3 ${
                        active
                          ? "border-cyan-400/30 bg-cyan-400/10"
                          : done
                          ? "border-emerald-400/20 bg-emerald-400/5"
                          : "border-white/10 bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-slate-100">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-slate-400">Step {index + 1}</div>
                        <div className="font-medium">{step.name}</div>
                      </div>
                      <Badge className={`rounded-full ${active ? "bg-cyan-300 text-slate-950" : done ? "bg-emerald-300 text-slate-950" : "bg-white/10 text-white"}`}>
                        {active ? "Active" : done ? "Done" : "Idle"}
                      </Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
            >
              <Card className="h-full rounded-[28px] border-white/10 bg-white/[0.03] text-white shadow-lg shadow-black/20">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-400/10 text-indigo-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </section>
        <section id="architecture" className="mt-16">
  <Card className="rounded-[30px] border-white/10 bg-white/[0.03] text-white shadow-xl shadow-black/20">
    <CardHeader>
      <CardTitle className="flex items-center gap-3 text-2xl">
        <Workflow className="h-6 w-6 text-cyan-200" />
        ForgeML Architecture
      </CardTitle>
      <CardDescription className="text-slate-400">
        End-to-end machine learning lifecycle from dataset ingestion to production inference and monitoring.
      </CardDescription>
    </CardHeader>

    <CardContent>
      <div className="grid gap-4 lg:grid-cols-4">
        <div className="rounded-[24px] border border-white/10 bg-slate-900/60 p-5">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
            <Upload className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">Data Layer</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Datasets are ingested, validated, and versioned before entering the ML lifecycle.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div>• Prefect ingestion flows</div>
            <div>• Validation gates</div>
            <div>• MinIO dataset storage</div>
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-slate-900/60 p-5">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-400/10 text-indigo-200">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">Training Layer</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Reproducible training pipelines build features, fit models, and evaluate performance.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div>• Feature pipelines</div>
            <div>• Scikit-learn training</div>
            <div>• Evaluation metrics</div>
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-slate-900/60 p-5">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-200">
            <GitBranch className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">Model Lifecycle</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            ForgeML tracks experiments, compares candidate models, and promotes production-ready versions.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div>• MLflow experiments</div>
            <div>• Model registry</div>
            <div>• Promotion logic</div>
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-slate-900/60 p-5">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-200">
            <Rocket className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">Serving & Monitoring</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Production models are served via API and monitored using platform observability tools.
          </p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <div>• FastAPI inference service</div>
            <div>• Prometheus metrics</div>
            <div>• Grafana dashboards</div>
          </div>
        </div>
      </div>

<div className="mt-8 rounded-[24px] border border-white/10 bg-slate-900/50 p-6">
  <div className="grid gap-4 lg:grid-cols-7">
    {[
      { name: "Ingest", icon: Upload },
      { name: "Validate", icon: ShieldCheck },
      { name: "Version", icon: Boxes },
      { name: "Train", icon: BrainCircuit },
      { name: "Track", icon: LineChart },
      { name: "Promote", icon: GitBranch },
      { name: "Serve", icon: Rocket },
    ].map((step, index, arr) => {
      const Icon = step.icon;
      const isLast = index === arr.length - 1;

      return (
        <div key={step.name} className="flex items-center gap-3 lg:gap-2">
          <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-3 text-xs text-slate-400">Step {index + 1}</div>
            <div className="mt-1 font-medium text-slate-200">{step.name}</div>
          </div>

          {!isLast && (
            <div className="hidden lg:flex items-center justify-center text-slate-500">
              <ArrowRight className="h-5 w-5" />
            </div>
          )}
        </div>
      );
    })}
  </div>
</div>
    </CardContent>
  </Card>
</section>

        <section id="datasets" className="mt-16 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="rounded-[30px] border-white/10 bg-white/[0.03] text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Database className="h-6 w-6 text-cyan-200" />
                Dataset Registry
              </CardTitle>
              <CardDescription className="text-slate-400">
                Trace versioned datasets with validation status and freshness.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {datasets.map((dataset) => (
                <div key={dataset.name + dataset.version} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-semibold">{dataset.name}</div>
                      <div className="mt-1 text-sm text-slate-400">
                        Version {dataset.version} · {dataset.rows} rows · Updated {dataset.freshness}
                      </div>
                    </div>
                    <Badge className={`rounded-full ${dataset.status === "Validated" ? "bg-emerald-300 text-slate-950" : "bg-amber-300 text-slate-950"}`}>
                      {dataset.status}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                      <span>Quality Gate</span>
                      <span>{dataset.status === "Validated" ? "Passed" : "Pending"}</span>
                    </div>
                    <Progress value={dataset.status === "Validated" ? 100 : 56} className="h-2 bg-white/10" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card id="registry" className="rounded-[30px] border-white/10 bg-white/[0.03] text-white">
            <CardHeader className="gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <GitBranch className="h-6 w-6 text-cyan-200" />
                  Model Registry & Promotion
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Search and inspect candidate runs, promotion decisions, and production stage history.
                </CardDescription>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search runs"
                    className="w-56 rounded-2xl border-white/10 bg-white/5 pl-9 text-white placeholder:text-slate-500"
                  />
                </div>
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white outline-none"
                >
                  {["All", "Production", "Promoted", "Rejected"].map((stage) => (
                    <option key={stage} value={stage} className="bg-slate-950">
                      {stage}
                    </option>
                  ))}
                </select>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {filteredRuns.map((run) => (
                <div key={run.id} className="grid gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-center">
                  <div>
                    <div className="font-semibold">{run.model}</div>
                    <div className="text-sm text-slate-400">Run {run.id} · Dataset {run.dataset}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Accuracy</div>
                    <div className="text-lg font-semibold">{run.metric}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Stage</div>
                    <Badge className={`mt-1 rounded-full ${run.stage === "Production" ? "bg-emerald-300 text-slate-950" : run.stage === "Promoted" ? "bg-cyan-300 text-slate-950" : "bg-white/10 text-white"}`}>
                      {run.stage}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section id="inference" className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-[30px] border-white/10 bg-white/[0.03] text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Rocket className="h-6 w-6 text-cyan-200" />
                Production Inference API
              </CardTitle>
              <CardDescription className="text-slate-400">
                Registry-aware serving with health checks, prediction contracts, and production model metadata.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-[28px] border border-white/10 bg-slate-900 p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="rounded-full bg-emerald-300 text-slate-950">/health</Badge>
                  <Badge className="rounded-full bg-cyan-300 text-slate-950">/predict</Badge>
                  <Badge className="rounded-full bg-white/10 text-white">/model-info</Badge>
                  <Badge className="rounded-full bg-white/10 text-white">/metrics</Badge>
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-sm text-slate-400">Request Payload</div>
                    <pre className="mt-3 overflow-x-auto text-sm leading-6 text-slate-200">
{`{
  "Age": 35,
  "Sex": "male",
  "Job": 2,
  "Housing": "own",
  "Saving_accounts": "little",
  "Checking_account": "moderate",
  "Credit_amount": 5000,
  "Duration": 24,
  "Purpose": "radio/TV"
}`}
                    </pre>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-sm text-slate-400">Prediction Response</div>
                    <pre className="mt-3 overflow-x-auto text-sm leading-6 text-emerald-200">
{`{
  "prediction": 1,
  "confidence": 0.9998,
  "model_version": "v002"
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card id="monitoring" className="rounded-[30px] border-white/10 bg-white/[0.03] text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <BarChart3 className="h-6 w-6 text-cyan-200" />
                Live Monitoring Snapshot
              </CardTitle>
              <CardDescription className="text-slate-400">
                Observe request volume, latency, health, and inference behavior through Prometheus and Grafana.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Request Volume</span>
                  <span className="font-semibold">2.5K</span>
                </div>
                <Progress value={100} className="h-2 bg-white/10 [&>div]:bg-emerald-400" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">API Latency</span>
                  <span className="font-semibold">42ms</span>
                </div>
                <Progress value={34} className="h-2 bg-white/10 [&>div]:bg-cyan-400" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Error Rate</span>
                  <span className="font-semibold">0.3%</span>
                </div>
                <Progress value={8} className="h-2 bg-white/10 [&>div]:bg-red-400" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="font-medium">Production model healthy</div>
                    <div className="text-sm text-slate-400">Registry, inference, and metrics endpoints are active.</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-16">
          <Card className="rounded-[34px] border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-emerald-500/10 text-white shadow-2xl shadow-cyan-950/10">
            <CardContent className="flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-cyan-200">Production-Ready ML Platform</div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight lg:text-4xl">
                  ForgeML turns ML workflows into a productized platform experience.
                </h2>
                <p className="mt-4 max-w-3xl text-slate-300">
                  From trusted data ingestion and validation to experiment tracking, production promotion, API serving, and monitoring — ForgeML is built to showcase modern AI infrastructure engineering.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
