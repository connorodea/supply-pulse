'use client'

import { useState, useRef, useCallback } from 'react'
import {
  Upload,
  CloudUpload,
  Package,
  TrendingUp,
  BarChart3,
  Truck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  RotateCcw,
  FileSpreadsheet,
  Shield,
} from 'lucide-react'

/* ─── Types ──────────────────────────────────────────────────────────── */

type DataType = 'product-catalog' | 'sales-history' | 'inventory-levels' | 'supplier-data'

type ImportStatus = 'Success' | 'Completed with errors' | 'Failed'

interface ImportRecord {
  date: string
  fileName: string
  dataType: string
  records: string
  status: ImportStatus
  errors: string
  action: 'View' | 'Retry'
}

/* ─── Mock Data ──────────────────────────────────────────────────────── */

const dataTypes: {
  id: DataType
  title: string
  icon: React.ElementType
  description: string
  meta: string
}[] = [
  {
    id: 'product-catalog',
    title: 'Product Catalog',
    icon: Package,
    description: 'SKUs, descriptions, categories, pricing',
    meta: '12,847 existing records',
  },
  {
    id: 'sales-history',
    title: 'Sales History',
    icon: TrendingUp,
    description: 'Historical sales transactions and orders',
    meta: '148,392 existing records',
  },
  {
    id: 'inventory-levels',
    title: 'Inventory Levels',
    icon: BarChart3,
    description: 'Current stock levels by warehouse',
    meta: 'Last updated: 2 hours ago',
  },
  {
    id: 'supplier-data',
    title: 'Supplier Data',
    icon: Truck,
    description: 'Supplier info, lead times, pricing',
    meta: '47 suppliers on file',
  },
]

const importHistory: ImportRecord[] = [
  {
    date: 'Apr 23, 2026',
    fileName: 'sales_q1_2026.csv',
    dataType: 'Sales History',
    records: '24,302',
    status: 'Success',
    errors: '0',
    action: 'View',
  },
  {
    date: 'Apr 22, 2026',
    fileName: 'inventory_snapshot_apr22.csv',
    dataType: 'Inventory Levels',
    records: '12,847',
    status: 'Success',
    errors: '3 warnings',
    action: 'View',
  },
  {
    date: 'Apr 20, 2026',
    fileName: 'new_skus_april.csv',
    dataType: 'Product Catalog',
    records: '156',
    status: 'Success',
    errors: '0',
    action: 'View',
  },
  {
    date: 'Apr 18, 2026',
    fileName: 'supplier_update.csv',
    dataType: 'Supplier Data',
    records: '47',
    status: 'Completed with errors',
    errors: '2 errors',
    action: 'View',
  },
  {
    date: 'Apr 15, 2026',
    fileName: 'sales_march.csv',
    dataType: 'Sales History',
    records: '31,204',
    status: 'Success',
    errors: '0',
    action: 'View',
  },
  {
    date: 'Apr 10, 2026',
    fileName: 'inventory_corrections.csv',
    dataType: 'Inventory Levels',
    records: '342',
    status: 'Failed',
    errors: '18 errors',
    action: 'Retry',
  },
]

const statusStyles: Record<ImportStatus, { badge: string; icon: React.ElementType }> = {
  Success: {
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    icon: CheckCircle2,
  },
  'Completed with errors': {
    badge: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    icon: AlertTriangle,
  },
  Failed: {
    badge: 'bg-red-500/15 text-red-400 border-red-500/20',
    icon: XCircle,
  },
}

interface QualityMetric {
  label: string
  score: number
  color: string
  barColor: string
}

const qualityMetrics: QualityMetric[] = [
  { label: 'Completeness', score: 97, color: 'text-emerald-400', barColor: 'bg-emerald-500' },
  { label: 'Accuracy', score: 93, color: 'text-emerald-400', barColor: 'bg-emerald-500' },
  { label: 'Consistency', score: 91, color: 'text-amber-400', barColor: 'bg-amber-500' },
  { label: 'Timeliness', score: 96, color: 'text-emerald-400', barColor: 'bg-emerald-500' },
]

/* ─── Page Component ─────────────────────────────────────────────────── */

export default function ImportDataPage() {
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [selectedType, setSelectedType] = useState<DataType | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) setUploadedFile(file)
  }, [])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setUploadedFile(file)
  }, [])

  const overallScore = 94

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {/* ── Header ─────────────────────────────────────────────── */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/10">
            <Upload className="h-5 w-5 text-accent-blue" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
              Import Data
            </h1>
            <p className="text-sm text-text-tertiary">
              Import your product catalog, sales history, inventory levels, and supplier data
            </p>
          </div>
        </div>

        {/* ── Upload Area ────────────────────────────────────────── */}
        <div className="mt-6">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative flex h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200 ${
              isDragOver
                ? 'border-accent-blue bg-accent-blue/[0.06]'
                : uploadedFile
                  ? 'border-emerald-500/40 bg-emerald-500/[0.04]'
                  : 'border-white/[0.08] bg-[#1E293B] hover:border-white/[0.16] hover:bg-[#1E293B]/80'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.tsv"
              onChange={handleFileChange}
              className="hidden"
            />

            {uploadedFile ? (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15">
                  <FileSpreadsheet className="h-7 w-7 text-emerald-400" />
                </div>
                <p className="mt-4 text-sm font-medium text-text-primary">
                  {uploadedFile.name}
                </p>
                <p className="mt-1 text-xs text-text-tertiary">
                  {(uploadedFile.size / 1024).toFixed(1)} KB — Ready to import
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setUploadedFile(null)
                  }}
                  className="mt-3 text-xs font-medium text-accent-blue transition-colors hover:text-accent-blue-hover"
                >
                  Choose a different file
                </button>
              </>
            ) : (
              <>
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-200 ${
                  isDragOver ? 'bg-accent-blue/20' : 'bg-white/[0.04]'
                }`}>
                  <CloudUpload className={`h-7 w-7 transition-colors duration-200 ${
                    isDragOver ? 'text-accent-blue' : 'text-text-tertiary'
                  }`} />
                </div>
                <p className="mt-4 text-sm font-medium text-text-primary">
                  Drag and drop your CSV file here
                </p>
                <p className="mt-1 text-sm text-text-tertiary">
                  or click to browse
                </p>
                <p className="mt-3 text-xs text-text-tertiary">
                  Supports: CSV, XLSX, TSV — Max 50MB
                </p>
              </>
            )}
          </div>
        </div>

        {/* ── Data Type Selection ────────────────────────────────── */}
        <div className="mt-8">
          <h2 className="text-base font-semibold text-text-primary">
            Choose data type to import
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dataTypes.map((dt) => {
              const Icon = dt.icon
              const isSelected = selectedType === dt.id
              return (
                <button
                  key={dt.id}
                  onClick={() => setSelectedType(isSelected ? null : dt.id)}
                  className={`group rounded-xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-accent-blue/40 bg-accent-blue/[0.06] ring-1 ring-accent-blue/20'
                      : 'border-white/[0.06] bg-[#1E293B] hover:border-white/[0.12] hover:bg-[#1E293B]/80'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 ${
                    isSelected ? 'bg-accent-blue/15' : 'bg-white/[0.04]'
                  }`}>
                    <Icon className={`h-5 w-5 transition-colors duration-200 ${
                      isSelected ? 'text-accent-blue' : 'text-text-tertiary group-hover:text-text-secondary'
                    }`} />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-text-primary">
                    {dt.title}
                  </p>
                  <p className="mt-1 text-xs text-text-tertiary">
                    {dt.description}
                  </p>
                  <p className={`mt-2 text-xs font-medium ${
                    isSelected ? 'text-accent-blue' : 'text-text-tertiary'
                  }`}>
                    {dt.meta}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Import History Table ────────────────────────────────── */}
        <div className="mt-8 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-4 flex items-center gap-2">
            <FileSpreadsheet className="h-4.5 w-4.5 text-accent-blue" />
            <h2 className="text-base font-semibold text-text-primary">
              Import History
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['Date', 'File Name', 'Data Type', 'Records', 'Status', 'Errors', 'Actions'].map(
                    (header) => (
                      <th
                        key={header}
                        className="px-3 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-text-tertiary first:pl-0 last:pr-0 last:text-right"
                      >
                        {header}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {importHistory.map((row, idx) => {
                  const style = statusStyles[row.status]
                  const StatusIcon = style.icon
                  return (
                    <tr
                      key={idx}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="whitespace-nowrap px-3 py-3 text-sm text-text-secondary first:pl-0">
                        {row.date}
                      </td>
                      <td className="px-3 py-3 text-sm font-mono text-text-primary">
                        {row.fileName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-sm text-text-secondary">
                        {row.dataType}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-sm tabular-nums text-text-primary">
                        {row.records}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${style.badge}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {row.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-sm text-text-tertiary">
                        {row.errors}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-right last:pr-0">
                        <button className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-accent-blue transition-colors hover:bg-accent-blue/10">
                          {row.action === 'Retry' ? (
                            <RotateCcw className="h-3 w-3" />
                          ) : (
                            <Eye className="h-3 w-3" />
                          )}
                          {row.action}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Data Quality Score ──────────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#1E293B] p-5">
          <div className="mb-5 flex items-center gap-2">
            <Shield className="h-4.5 w-4.5 text-emerald-400" />
            <h2 className="text-base font-semibold text-text-primary">
              Data Quality Score
            </h2>
            <span className="ml-auto text-xs text-text-tertiary">
              Last assessed: 2 hours ago
            </span>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
            {/* Overall score */}
            <div className="flex flex-col items-center lg:w-48 lg:shrink-0">
              <div className="relative flex h-32 w-32 items-center justify-center">
                {/* Background ring */}
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 128 128">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${(overallScore / 100) * 2 * Math.PI * 56} ${2 * Math.PI * 56}`}
                  />
                </svg>
                <div className="text-center">
                  <span className="text-3xl font-bold tracking-tight text-text-primary">
                    {overallScore}
                  </span>
                  <span className="text-lg font-medium text-text-tertiary">/100</span>
                </div>
              </div>
              <p className="mt-2 text-sm font-medium text-emerald-400">Excellent</p>
            </div>

            {/* Breakdown bars */}
            <div className="flex-1 space-y-4">
              {qualityMetrics.map((metric) => (
                <div key={metric.label}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">
                      {metric.label}
                    </span>
                    <span className={`text-sm font-semibold tabular-nums ${metric.color}`}>
                      {metric.score}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full ${metric.barColor} transition-all duration-500`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
