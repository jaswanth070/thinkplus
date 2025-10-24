import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { studyMaterials } from "@/lib/data";
import { Download, FileText } from "lucide-react";

export default function MaterialsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Study Materials</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Access and download curated notes, e-books, and other resources to supplement your learning.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Available Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {studyMaterials.map((material) => (
                <li key={material.id} className="flex items-center justify-between p-4 rounded-lg bg-background hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <FileText className="h-6 w-6 text-primary" />
                    <div>
                      <h3 className="font-semibold">{material.title}</h3>
                      <p className="text-sm text-muted-foreground">{material.description}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <Download className="h-5 w-5" />
                    <span className="sr-only">Download {material.title}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
