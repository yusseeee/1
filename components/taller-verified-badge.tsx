import { Shield, CheckCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TallerVerifiedBadgeProps {
  isVerified: boolean
  className?: string
}

export function TallerVerifiedBadge({ isVerified, className = "" }: TallerVerifiedBadgeProps) {
  if (!isVerified) return null

  return (
    <Badge
      variant="secondary"
      className={`bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 ${className}`}
    >
      <Shield className="h-3 w-3 mr-1" />
      Verificado
    </Badge>
  )
}

export function TallerVerificationStatus({ status }: { status: "verified" | "pending" | "rejected" }) {
  const statusConfig = {
    verified: {
      icon: CheckCircle,
      text: "Taller Verificado",
      className: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300",
    },
    pending: {
      icon: Shield,
      text: "Verificación Pendiente",
      className: "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300",
    },
    rejected: {
      icon: Shield,
      text: "Verificación Rechazada",
      className: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300",
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant="secondary" className={config.className}>
      <Icon className="h-3 w-3 mr-1" />
      {config.text}
    </Badge>
  )
}
