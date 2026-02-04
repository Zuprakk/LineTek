'use client';

import { useLanguage } from '@/contexts/language-context';
import { quotePageContent } from '@/lib/content';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Card, CardContent } from '@/components/ui/card';
import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { UploadCloud, File as FileIcon, X } from 'lucide-react';
import { addQuoteRequest } from '@/firebase/storage/operations';

export default function QuotePage() {
    const { language } = useLanguage();
    const content = quotePageContent[language];
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Enhanced validation schema with more specific rules
    const formSchema = z.object({
        name: z.string()
            .min(2, { message: language === 'en' ? "Name must be at least 2 characters." : "İsim en az 2 karakter olmalıdır." })
            .max(100, { message: language === 'en' ? "Name must be less than 100 characters." : "İsim 100 karakterden az olmalıdır." })
            .refine(value => !/<script/i.test(value), { message: language === 'en' ? "Invalid characters detected." : "Geçersiz karakterler algılandı." }),
        email: z.string()
            .email({ message: language === 'en' ? "Please enter a valid email." : "Lütfen geçerli bir e-posta girin." })
            .refine(value => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value), { 
                message: language === 'en' ? "Please enter a valid email format." : "Lütfen geçerli bir e-posta formatı girin." 
            }),
        company: z.string().optional().transform(val => val?.trim() || ''),
        service: z.string({ required_error: language === 'en' ? "Please select a service." : "Lütfen bir hizmet seçin." })
            .min(1, { message: language === 'en' ? "Please select a service." : "Lütfen bir hizmet seçin." }),
        projectDescription: z.string()
            .min(10, { message: language === 'en' ? "Description must be at least 10 characters." : "Açıklama en az 10 karakter olmalıdır." })
            .max(2000, { message: language === 'en' ? "Description must be less than 2000 characters." : "Açıklama 2000 karakterden az olmalıdır." })
            .refine(value => !/<script/i.test(value), { message: language === 'en' ? "Invalid characters detected in description." : "Açıklamada geçersiz karakterler algılandı." }),
    });

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            projectDescription: "",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        try {
            await addQuoteRequest(values, file);
            
            const successDescription = file 
                ? content.form.success.descriptionWithFile.replace('{fileName}', file.name)
                : content.form.success.description;

            toast({
                title: content.form.success.title,
                description: successDescription,
            });

            form.reset();
            setFile(null);
        } catch (error) {
            console.error("Error submitting quote request:", error);
            toast({
                variant: "destructive",
                title: content.form.error.title,
                description: content.form.error.description,
            });
        } finally {
            setIsSubmitting(false);
        }
    }
    
    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        const uploadedFile = e.dataTransfer.files?.[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const openFileDialog = () => {
        fileInputRef.current?.click();
    };


    return (
        <div>
            {/* Header Section */}
            <section className="py-12 md:py-24 lg:py-32 bg-card border-b">
                <div className="container mx-auto text-center px-4 md:px-6">
                    <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                        {content.title}
                    </h1>
                    <p className="mx-auto mt-4 max-w-3xl text-muted-foreground md:text-xl">
                        {content.subtitle}
                    </p>
                </div>
            </section>
            
            {/* Form Section */}
            <section className="py-12 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <Card className="max-w-3xl mx-auto">
                        <CardContent className="p-6 md:p-8">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{content.form.name.label}</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder={content.form.name.placeholder} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="email"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{content.form.email.label}</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder={content.form.email.placeholder} {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                    <FormField
                                        control={form.control}
                                        name="company"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{content.form.company.label}</FormLabel>
                                                <FormControl>
                                                    <Input placeholder={content.form.company.placeholder} {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="service"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{content.form.service.label}</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder={content.form.service.placeholder} />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {content.form.service.options.map(option => (
                                                            <SelectItem key={option} value={option}>{option}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="projectDescription"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{content.form.projectDescription.label}</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder={content.form.projectDescription.placeholder}
                                                        className="min-h-[150px]"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    
                                     <FormItem>
                                        <FormLabel>{content.form.file.label}</FormLabel>
                                        <div
                                            onClick={openFileDialog}
                                            onDragOver={handleDragOver}
                                            onDragLeave={handleDragLeave}
                                            onDrop={handleDrop}
                                            className={cn(
                                                'relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors',
                                                isDragOver ? 'border-primary bg-primary/10' : 'border-input hover:border-primary/50'
                                            )}
                                        >
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleFileSelect}
                                                className="hidden"
                                                accept=".pdf,.zip,.step,.stp,.dwg,.jpg,.jpeg,.png,.stl,.iges,.igs"
                                            />
                                            {file ? (
                                                <div className="flex flex-col sm:flex-row items-center gap-4 text-center">
                                                    <FileIcon className="h-10 w-10 text-muted-foreground" />
                                                    <div className="text-left">
                                                        <p className="font-medium break-all">{file.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {(file.size / 1024).toFixed(2)} KB
                                                        </p>
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="absolute top-2 right-2 rounded-full h-8 w-8"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setFile(null);
                                                        }}
                                                    >
                                                        <X className="h-4 w-4" />
                                                        <span className="sr-only">{content.form.file.remove}</span>
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="text-center text-muted-foreground">
                                                    <UploadCloud className="mx-auto h-12 w-12" />
                                                    <p className="mt-4 font-semibold text-foreground">
                                                        {isDragOver ? content.form.file.dropzoneHover : content.form.file.dropzone}
                                                    </p>
                                                    <p className="text-sm mt-1">{content.form.file.description}</p>
                                                </div>
                                            )}
                                        </div>
                                    </FormItem>

                                    <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                                        {isSubmitting ? content.form.submitting : content.form.submit}
                                    </Button>
                                </form>
                            </Form>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
}