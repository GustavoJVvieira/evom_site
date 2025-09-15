import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full bg-card border-t">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Logo />
            <p className="text-muted-foreground">Unlock your potential with our world-class courses.</p>
            <div className="flex gap-2">
                <Button size="icon" variant="ghost"><Twitter className="h-5 w-5"/></Button>
                <Button size="icon" variant="ghost"><Facebook className="h-5 w-5"/></Button>
                <Button size="icon" variant="ghost"><Instagram className="h-5 w-5"/></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-3">
            <div className="space-y-2">
              <h4 className="font-semibold">Platform</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Browse Courses</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">For Business</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Become an Instructor</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Press</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
              </ul>
            </div>
            <div className="space-y-2 col-span-2 md:col-span-1">
              <h4 className="font-semibold">Stay Updated</h4>
              <p className="text-muted-foreground">Join our newsletter to get the latest updates.</p>
              <form className="flex gap-2">
                <Input type="email" placeholder="Enter your email" className="flex-1"/>
                <Button type="submit" variant="secondary">Subscribe</Button>
              </form>
            </div>
          </div>
        </div>
        <Separator className="my-8"/>
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Evolanding. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
                <Link href="#" className="hover:text-foreground">Terms of Service</Link>
                <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
