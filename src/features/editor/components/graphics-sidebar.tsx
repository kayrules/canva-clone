"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { AlertTriangle, Search, ChevronLeft, Sparkles } from "lucide-react";

import { ActiveTool, Editor } from "@/features/editor/types";
import { ToolSidebarClose } from "@/features/editor/components/tool-sidebar-close";
import { ToolSidebarHeader } from "@/features/editor/components/tool-sidebar-header";

import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// Import the graphics data
import graphicsData from "@/../public/graphics/graphics-data.json";

interface GraphicsSidebarProps {
  editor: Editor | undefined;
  activeTool: ActiveTool;
  onChangeActiveTool: (tool: ActiveTool) => void;
}

interface Graphic {
  id: string;
  filename: string;
  name: string;
  tags: string[];
  url: string;
}

interface Collection {
  id: string;
  name: string;
  description: string;
  graphics: Graphic[];
}

export const GraphicsSidebar = ({
  editor,
  activeTool,
  onChangeActiveTool,
}: GraphicsSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollection, setSelectedCollection] = useState<Collection | null>(null);

  const collections = graphicsData.collections as Collection[];

  // Search across all graphics by tags
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase();
    const results: Graphic[] = [];

    collections.forEach((collection) => {
      collection.graphics.forEach((graphic) => {
        const matchesTags = graphic.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );
        const matchesName = graphic.name.toLowerCase().includes(query);

        if (matchesTags || matchesName) {
          results.push(graphic);
        }
      });
    });

    return results;
  }, [searchQuery, collections]);

  const onClose = () => {
    onChangeActiveTool("select");
  };

  const handleGraphicClick = (graphicUrl: string) => {
    // Convert .png URLs to .svg since we created SVG files
    const svgUrl = graphicUrl.replace('.png', '.svg');
    editor?.addImage(svgUrl);
  };

  const handleBackToCollections = () => {
    setSelectedCollection(null);
    setSearchQuery("");
  };

  // Show search results if there's a search query
  const showSearchResults = searchQuery.trim() !== "";
  const showCollectionDetails = !showSearchResults && selectedCollection !== null;
  const showCollectionsList = !showSearchResults && selectedCollection === null;

  return (
    <aside
      className={cn(
        "bg-white relative border-r z-[40] w-[360px] h-full flex flex-col",
        activeTool === "graphics" ? "visible" : "hidden"
      )}
    >
      <ToolSidebarHeader
        title="Graphics"
        description="Add cliparts and graphics to your canvas"
      />

      {/* Search Box */}
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search graphics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Back Button - Show when viewing a collection */}
      {showCollectionDetails && (
        <div className="p-4 border-b">
          <Button
            onClick={handleBackToCollections}
            variant="ghost"
            className="w-full justify-start"
            size="sm"
          >
            <ChevronLeft className="size-4 mr-2" />
            Back to Collections
          </Button>
        </div>
      )}

      <ScrollArea>
        <div className="p-4">
          {/* Search Results */}
          {showSearchResults && (
            <div>
              <p className="text-sm text-muted-foreground mb-4">
                {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} found
              </p>
              <div className="grid grid-cols-2 gap-4">
                {searchResults.map((graphic) => (
                  <button
                    key={graphic.id}
                    onClick={() => handleGraphicClick(graphic.url)}
                    className="relative w-full h-[100px] group hover:opacity-75 transition bg-muted rounded-sm overflow-hidden border flex items-center justify-center"
                  >
                    <img
                      src={graphic.url.replace('.png', '.svg')}
                      alt={graphic.name}
                      className="max-w-[80%] max-h-[80%] object-contain"
                    />
                    <div className="opacity-0 group-hover:opacity-100 absolute left-0 bottom-0 w-full text-[10px] truncate text-white p-1 bg-black/50 text-left">
                      {graphic.name}
                    </div>
                  </button>
                ))}
              </div>
              {searchResults.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <AlertTriangle className="size-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No graphics found for "{searchQuery}"
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Collections List */}
          {showCollectionsList && (
            <div className="space-y-3">
              <p className="text-sm font-medium mb-4 flex items-center">
                <Sparkles className="size-4 mr-2" />
                Browse Collections
              </p>
              {collections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection)}
                  className="w-full p-4 border rounded-lg hover:bg-muted transition text-left group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-sm group-hover:text-primary transition">
                        {collection.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {collection.description}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {collection.graphics.length} graphic{collection.graphics.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                    <ChevronLeft className="size-5 rotate-180 text-muted-foreground group-hover:text-primary transition" />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Collection Details */}
          {showCollectionDetails && selectedCollection && (
            <div>
              <div className="mb-4">
                <h3 className="font-semibold text-lg">{selectedCollection.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedCollection.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {selectedCollection.graphics.map((graphic) => (
                  <button
                    key={graphic.id}
                    onClick={() => handleGraphicClick(graphic.url)}
                    className="relative w-full h-[100px] group hover:opacity-75 transition bg-muted rounded-sm overflow-hidden border flex items-center justify-center"
                  >
                    <img
                      src={graphic.url.replace('.png', '.svg')}
                      alt={graphic.name}
                      className="max-w-[80%] max-h-[80%] object-contain"
                    />
                    <div className="opacity-0 group-hover:opacity-100 absolute left-0 bottom-0 w-full text-[10px] truncate text-white p-1 bg-black/50 text-left">
                      {graphic.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <ToolSidebarClose onClick={onClose} />
    </aside>
  );
};
