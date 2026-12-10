"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Linkedin, Mail, Instagram } from "lucide-react"
import GlassSurface from "@/components/GlassSurface"

export function ContactModal({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {variant === "dark" ? (
          <Button
            size="lg"
            className="rounded-full border px-8 text-base font-semibold transition-all hover:scale-105"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              borderColor: "rgba(255,255,255,0.2)",
            }}
          >
            Contact Me
          </Button>
        ) : (
          <Button
            size="lg"
            className="rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90"
          >
            Contact Me
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="border-0 bg-transparent p-0 shadow-none sm:max-w-md [&_[data-slot=dialog-close]]:text-white/70 [&_[data-slot=dialog-close]:hover]:text-white">
        <GlassSurface
          width="100%"
          height="auto"
          borderRadius={24}
          borderWidth={0.06}
          brightness={62}
          opacity={0.66}
          blur={5}
          displace={0.22}
          saturation={1.08}
          distortionScale={-72}
          redOffset={0}
          greenOffset={3}
          blueOffset={5}
          backgroundOpacity={0.1}
          className="contact-modal-glass w-full border border-white/20 bg-white/12 shadow-[0_10px_30px_rgba(6,8,24,0.22)]"
        >
          <div className="w-full p-6 sm:p-8">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl font-bold text-white">
                {"Let's Connect"}
              </DialogTitle>
              <DialogDescription className="text-white/70">
                Reach out through any of these platforms.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/divyansh-porwal/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 text-left transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <div className="flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 transition-colors group-hover:bg-white/15">
                  <Linkedin className="size-5 text-white/90" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">LinkedIn</p>
                  <p className="text-xs text-white/65">Professional network</p>
                </div>
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&to=contactdivyansh007@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 text-left transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <div className="flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 transition-colors group-hover:bg-white/15">
                  <Mail className="size-5 text-white/90" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Gmail</p>
                  <p className="text-xs text-white/65">Send me an email</p>
                </div>
              </a>
              <a
                href="https://www.instagram.com/ace_divyansh/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/5 p-4 text-left transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <div className="flex size-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 transition-colors group-hover:bg-white/15">
                  <Instagram className="size-5 text-white/90" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Instagram</p>
                  <p className="text-xs text-white/65">Follow my journey</p>
                </div>
              </a>
            </div>
          </div>
        </GlassSurface>
      </DialogContent>
    </Dialog>
  )
}
