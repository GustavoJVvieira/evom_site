import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Logo />
            <p className="text-muted-foreground">Desbloqueie seu potencial com nossos cursos de classe mundial.</p>
            <div className="flex gap-2">
                <Button size="icon" variant="ghost"><Twitter className="h-5 w-5"/></Button>
                <Button size="icon" variant="ghost"><Facebook className="h-5 w-5"/></Button>
                <Button size="icon" variant="ghost"><Instagram className="h-5 w-5"/></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-3">
            <div className="space-y-2">
              <h4 className="font-semibold">Plataforma</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Navegar nos Cursos</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Para Empresas</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Torne-se um Instrutor</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Empresa</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Sobre Nós</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Carreiras</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Imprensa</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div className="space-y-2 col-span-2 md:col-span-1">
              <h4 className="font-semibold">Mantenha-se Atualizado</h4>
              <p className="text-muted-foreground">Assine nossa newsletter para receber as últimas atualizações.</p>
              <form className="flex gap-2">
                <Input type="email" placeholder="Digite seu e-mail" className="flex-1"/>
                <Button type="submit" variant="secondary">Inscrever-se</Button>
              </form>
            </div>
          </div>
        </div>
        <Separator className="my-8"/>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Evolanding. Todos os direitos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <Link href="#" className="hover:text-foreground">Termos de Serviço</Link>
                <Link href="#" className="hover:text-foreground">Política de Privacidade</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
