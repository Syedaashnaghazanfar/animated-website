import { useEffect, useState } from 'react';
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
} from '@/components/ui/command';
import { navLinks, projects, journalEntries } from '@/data/data';
import { Layout, FileText, Navigation, Mail } from 'lucide-react';

interface CommandPaletteProps {
    onSelectJournal: (id: string) => void;
}

export default function CommandPalette({ onSelectJournal }: CommandPaletteProps) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((prev) => !prev);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    const handleNavigate = (href: string) => {
        setOpen(false);
        const el = document.querySelector(href);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleJournal = (id: string) => {
        setOpen(false);
        onSelectJournal(id);
    };

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Search pages, projects, articles..." />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>

                <CommandGroup heading="Navigation">
                    {navLinks.map((link) => (
                        <CommandItem
                            key={link.href}
                            onSelect={() => handleNavigate(link.href)}
                            className="cursor-pointer"
                        >
                            <Navigation className="mr-2 h-4 w-4 text-neon/50" />
                            <span>{link.label}</span>
                        </CommandItem>
                    ))}
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Projects">
                    {projects.map((project) => (
                        <CommandItem
                            key={project.id}
                            onSelect={() => handleNavigate('#lab')}
                            className="cursor-pointer"
                        >
                            <Layout className="mr-2 h-4 w-4 text-neon/50" />
                            <span>{project.title}</span>
                            <span className="ml-auto text-[10px] font-mono text-muted-foreground">
                                {project.category}
                            </span>
                        </CommandItem>
                    ))}
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Journal">
                    {journalEntries.map((entry) => (
                        <CommandItem
                            key={entry.id}
                            onSelect={() => handleJournal(entry.id)}
                            className="cursor-pointer"
                        >
                            <FileText className="mr-2 h-4 w-4 text-neon/50" />
                            <span>{entry.title}</span>
                            <span className="ml-auto text-[10px] font-mono text-muted-foreground">
                                {entry.readTime}
                            </span>
                        </CommandItem>
                    ))}
                </CommandGroup>

                <CommandSeparator />

                <CommandGroup heading="Actions">
                    <CommandItem onSelect={() => handleNavigate('#contact')} className="cursor-pointer">
                        <Mail className="mr-2 h-4 w-4 text-neon/50" />
                        <span>Get in Touch</span>
                    </CommandItem>
                </CommandGroup>
            </CommandList>

            <div className="border-t border-white/[0.06] px-4 py-2 flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground/40">
                    Navigate with ↑↓ · Select with ↵
                </span>
                <span className="text-[10px] font-mono text-muted-foreground/40">
                    ESC to close
                </span>
            </div>
        </CommandDialog>
    );
}
