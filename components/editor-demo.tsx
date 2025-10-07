"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, ImageIcon, Wand2 } from "lucide-react"

export function EditorDemo() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Get Started
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Try The AI Editor</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Prompt Engine */}
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Wand2 className="h-4 w-4 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Prompt Engine</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => document.getElementById("image-upload")?.click()}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Image
                  </Button>
                </label>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Batch Processing</label>
                  <Badge variant="secondary" className="text-xs bg-primary text-primary-foreground">
                    NEW
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Reference Image: 0/9</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Add Image</p>
                  <p className="text-xs text-muted-foreground">Max 9 files</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano-technology, glowing ultra-detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Wand2 className="h-4 w-4 mr-2" />
                Generate Now
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <ImageIcon className="h-4 w-4 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Output Gallery</h3>
            </div>

            <p className="text-sm text-muted-foreground mb-4">Your edits will AI creations appear here instantly</p>

            <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center min-h-[400px] bg-muted/20">
              {uploadedImage ? (
                <img
                  src={uploadedImage || "/placeholder.svg"}
                  alt="Uploaded"
                  className="max-w-full max-h-[350px] rounded-lg"
                />
              ) : (
                <>
                  <ImageIcon className="h-16 w-16 text-muted-foreground/50 mb-4" />
                  <p className="text-lg font-medium text-muted-foreground mb-2">Ready for instant generation</p>
                  <p className="text-sm text-muted-foreground text-center">Enter your prompt and unleash the power</p>
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
