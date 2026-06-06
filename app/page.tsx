import Link from "next/link";
import { TrendingUp, BarChart3, Shield, Smartphone, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: BarChart3,
    title: "Dashboard Visual",
    description: "Visualize suas receitas, despesas e saldo em gráficos interativos por categoria.",
  },
  {
    icon: Shield,
    title: "Dados Seguros",
    description: "Autenticação e dados protegidos com Row Level Security via Supabase.",
  },
  {
    icon: Smartphone,
    title: "Responsivo",
    description: "Acesse de qualquer dispositivo — desktop, tablet ou celular.",
  },
];

const benefits = [
  "Registre receitas e despesas com categorias",
  "Filtre por mês, categoria e tipo",
  "Busque transações por descrição",
  "Exporte seus dados em CSV",
  "Dashboard com gráficos de pizza",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">FinançasPro</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Começar grátis</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full">
            Controle financeiro pessoal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Organize suas finanças{" "}
            <span className="text-blue-600">de forma simples</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Registre receitas e despesas, visualize gráficos por categoria e tenha sempre uma
            visão clara do seu saldo mensal.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" asChild>
              <Link href="/register">
                Criar conta grátis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/login">Já tenho uma conta</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            Tudo que você precisa
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center space-y-3">
                <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Uma ferramenta completa para você
          </h2>
          <ul className="space-y-3 text-left">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                <span className="text-gray-700">{b}</span>
              </li>
            ))}
          </ul>
          <Button size="lg" asChild>
            <Link href="/register">
              Começar agora — é grátis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 text-center text-sm text-gray-500">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="bg-blue-600 p-1 rounded">
            <TrendingUp className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-semibold text-gray-700">FinançasPro</span>
        </div>
        <p>Construído com Next.js, Supabase e shadcn/ui</p>
      </footer>
    </div>
  );
}
