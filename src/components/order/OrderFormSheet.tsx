"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useProduct } from "@/contexts/ProductContext";

import type { Variant, FormValues } from "@/types/index";

import * as z from "zod";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { X, Loader2, CheckCircle2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";


const createFormSchema = (allowedVariants: string[]) =>
    z.object({
        firstName: z
            .string()
            .min(2, "First name must be at least 2 characters"),

        lastName: z
            .string()
            .min(2, "Last name must be at least 2 characters"),

        email: z
            .email("Please enter a valid email address"),

        phone: z
            .string()
            .min(9, "Phone number must be at least 9 characters")
            .regex(/^\+?\d{9,15}$/, "Please enter a valid phone number"),

        variant: z
            .string()
            .refine((value) => allowedVariants.includes(value), {
                message: "Please select a product variant",
            }),
    });


export default function OrderFormSheet() {

    const { variants, selectedVariant, setSelectedVariant } = useProduct();

    const [open, setOpen] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const allowedVariants = variants.map((v) => v.value);

    const formSchema = createFormSchema(allowedVariants);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            variant: selectedVariant,
        },
        mode: "onChange",
    });

    useEffect(() => {
        if (open) {
            form.setValue("variant", selectedVariant || "auto");
        }
    }, [open, selectedVariant, form]);

    const onSubmit = (data: FormValues) => {
        setIsSubmitting(true);
        console.log("Order submitted:", data);

        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);

            setTimeout(() => {
                setIsSuccess(false);
                setOpen(false);
                form.reset({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    variant: selectedVariant,
                });
            }, 3000);
        }, 3000);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button>Order</Button>
            </SheetTrigger>

            <SheetContent
                side="right"
                className="w-[400px] sm:w-[540px] border-l p-0 overflow-hidden"
            >
                <DialogTitle className="sr-only">
                    Pre-order OAK 4 D
                </DialogTitle>

                <div className="relative flex h-full flex-col">
                    <div className="absolute right-4 top-4 z-10">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setOpen(false)}
                            disabled={isSubmitting}
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 pt-20">
                        <h2 className="mb-8 text-2xl font-bold">
                            Pre-order OAK 4 D
                        </h2>

                        <Form {...form}>
                            <form
                                onSubmit={form.handleSubmit(onSubmit)}
                                className="space-y-6"
                            >
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    disabled={isSubmitting}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>First Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Enter your first name" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    disabled={isSubmitting}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Last Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Enter your last name" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="email"
                                    disabled={isSubmitting}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="email"
                                                    placeholder="example@email.com"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="phone"
                                    disabled={isSubmitting}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="tel"
                                                    placeholder="+1 555 555 5555"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="variant"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Lens Variant</FormLabel>
                                            <Select
                                                value={field.value}
                                                onValueChange={(value) => {
                                                    field.onChange(value);
                                                    setSelectedVariant(value as Variant);
                                                }}
                                                disabled={isSubmitting}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="w-full">
                                                        <SelectValue placeholder="Select a variant" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {variants.map((variant) => (
                                                        <SelectItem
                                                            key={variant.value}
                                                            value={variant.value}
                                                        >
                                                            {variant.label} · {variant.price}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="pt-8">
                                    {isSubmitting ? (
                                        <Button disabled className="w-full" size="lg">
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            Processing...
                                        </Button>
                                    ) : (
                                        <Button
                                            type="submit"
                                            size="lg"
                                            className="w-full"
                                            disabled={!form.formState.isValid}
                                        >
                                            Submit Order
                                        </Button>
                                    )}
                                </div>
                            </form>
                        </Form>
                    </div>

                    {isSuccess && (
                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background p-8">
                            <div className="absolute right-4 top-4 z-10">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setOpen(false)}
                                    disabled={isSubmitting}
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                            <CheckCircle2 className="mb-6 h-16 w-16 text-primary" />
                            <h2 className="mb-2 text-2xl font-bold">
                                Order placed successfully
                            </h2>
                            <p className="text-muted-foreground">
                                Thank you for your order. We will contact you shortly.
                            </p>
                        </div>
                    )}
                    
                </div>

            </SheetContent>
        </Sheet>
    );
}
