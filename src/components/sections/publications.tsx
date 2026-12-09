"use client";

import { useState, useMemo } from "react";
import { publications } from "@/data/publications";
import PublicationCard from "@/components/publication-card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

const Publications = () => {
  const [selectedYear, setSelectedYear] = useState<string>("all");

  // Get unique years for the filter
  const uniqueYears = useMemo(() => {
    const years = Array.from(new Set(publications.map(pub => pub.year)));
    return years.sort((a, b) => b - a);
  }, []);

  // Filter and sort publications
  const filteredPublications = useMemo(() => {
    let filtered = [...publications];

    // Apply year filter
    if (selectedYear !== "all") {
      filtered = filtered.filter(pub => pub.year === parseInt(selectedYear));
    }

    filtered.sort((a, b) => b.year - a.year);

    return filtered;
  }, [selectedYear]);

  return (
    <section id="publications" className="px-6 sm:px-8 lg:px-10 pt-8 pb-12 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Simplified Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 mb-3">
            Publications
          </h2>
        </div>

        {/* Year Filter */}
        <div className="flex justify-center lg:justify-end mb-8">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-600" aria-hidden="true" />
            <select
              aria-label="Filter publications by year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="text-sm border border-slate-200 rounded-md px-3 py-1 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">All Years</option>
              {uniqueYears.map((year) => (
                <option key={year} value={year}>
                  {year} ({publications.filter(p => p.year === year).length})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Publications Grid */}
        {filteredPublications.length > 0 ? (
          <div className="grid gap-6">
            {filteredPublications.map((publication, index) => (
              <PublicationCard
                key={publication.id}
                publication={publication}
                featured={publication.featured}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">
              No publications found matching the current filters.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSelectedYear("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Publications;
