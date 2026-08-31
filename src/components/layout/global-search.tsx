"use client";

import { useMemo, useState } from "react";
import { useRouter } from "@/i18n/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { searchIndex } from "@/data/mock";
import { useLocale } from "@/i18n/use-locale";

interface GlobalSearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GlobalSearch({ open, onOpenChange }: GlobalSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { t } = useLocale();

  const localized = useMemo(() => {
    return searchIndex.map((item) => {
      if (item.type === "page") {
        return { ...item, title: t(item.title), subtitle: t("search.page") };
      }
      if (item.type === "product") {
        const name = t(`products.names.${item.title}`);
        const category = t(`products.categories.${item.subtitle}`);
        return {
          ...item,
          title: name === `products.names.${item.title}` ? item.title : name,
          subtitle:
            category === `products.categories.${item.subtitle}`
              ? item.subtitle
              : category,
        };
      }
      return item;
    });
  }, [t]);

  const filtered = useMemo(() => {
    if (!query) return localized.slice(0, 12);
    const q = query.toLowerCase();
    return localized.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q),
    );
  }, [query, localized]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof filtered> = {};
    filtered.forEach((item) => {
      if (!groups[item.type]) groups[item.type] = [];
      groups[item.type].push(item);
    });
    return groups;
  }, [filtered]);

  const handleSelect = (href: string) => {
    onOpenChange(false);
    setQuery("");
    router.push(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("search.commandTitle")}
      description={t("search.commandDescription")}
    >
      <CommandInput
        placeholder={t("search.placeholder")}
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>{t("search.empty")}</CommandEmpty>
        {Object.entries(grouped).map(([type, items]) => (
          <CommandGroup key={type} heading={t(`search.${type}`)}>
            {items.map((item) => (
              <CommandItem
                key={item.id}
                value={`${item.title} ${item.subtitle}`}
                onSelect={() => handleSelect(item.href)}
              >
                <div className="flex flex-col">
                  <span>{item.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.subtitle}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
