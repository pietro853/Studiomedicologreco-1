import React from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function StarDisplay({ value }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`w-3.5 h-3.5 ${s <= value ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews"],
    queryFn: () => base44.entities.Review.list("-created_date", 6),
  });

  if (reviews.length === 0) return null;

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading text-xl font-bold text-foreground">Cosa dicono i pazienti</h2>
          <div className="flex items-center gap-1.5 mt-0.5 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-foreground">{avgRating}</span>
            <span>— {reviews.length} recension{reviews.length === 1 ? "e" : "i"}</span>
          </div>
        </div>
        <Link to="/recensioni">
          <Button variant="outline" size="sm">Vedi tutte</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {reviews.slice(0, 4).map((r) => (
          <Card key={r.id} className="bg-card">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">{r.author_name}</span>
                <StarDisplay value={r.rating} />
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3">{r.comment}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Link to="/recensioni">
          <Button variant="ghost" size="sm" className="text-primary">
            Lascia la tua recensione →
          </Button>
        </Link>
      </div>
    </section>
  );
}