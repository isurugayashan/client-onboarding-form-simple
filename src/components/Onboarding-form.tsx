"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { onboardingSchema, type OnboardingFormData, serviceOptions } from "@/lib/validation"
import { useSearchParams } from "next/navigation"
import {ApiError, submitOnboardingForm} from "@/lib/api";
import { toast } from "sonner"

export function OnboardingForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    //Query params
    const searchParams = useSearchParams()
    const getDefaultValues = (): Partial<OnboardingFormData> => {
        const defaults: Partial<OnboardingFormData> = {
            services: [],
            acceptTerms: false,
        }

        if (searchParams.get("fullName")) {
            defaults.fullName = searchParams.get("fullName") || undefined
        }
        if (searchParams.get("email")) {
            defaults.email = searchParams.get("email") || undefined
        }
        if (searchParams.get("company") || searchParams.get("companyName")) {
            defaults.companyName = searchParams.get("company") || searchParams.get("companyName") || undefined
        }
        if (searchParams.get("budget") || searchParams.get("budgetUsd")) {
            const budget = searchParams.get("budget") || searchParams.get("budgetUsd")
            if (budget && !isNaN(Number(budget))) {
                defaults.budgetUsd = Number(budget)
            }
        }
        if (searchParams.get("startDate") || searchParams.get("projectStartDate")) {
            defaults.projectStartDate = searchParams.get("startDate") || searchParams.get("projectStartDate") || undefined
        }

        const serviceParams = searchParams.getAll("service")
        if (serviceParams.length > 0) {
            const validServices = serviceParams.filter((service) => serviceOptions.some((option) => option.value === service))
            if (validServices.length > 0) {
                defaults.services = validServices as any
            }
        }
        return defaults
    }

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        reset,
    } = useForm<OnboardingFormData>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: getDefaultValues(),
    })

    const watchedServices = watch("services")
    const watchedAcceptTerms = watch("acceptTerms")

    const handleServiceChange = (service: string, checked: boolean) => {
        const currentServices = watchedServices || []
        if (checked) {
            setValue("services", [...currentServices, service] as any)
        } else {
            setValue("services", currentServices.filter((s) => s !== service) as any)
        }
    }

    const onSubmit = async (data: OnboardingFormData) => {
        setIsSubmitting(true)
        try {
            await submitOnboardingForm(data)

            toast.success("Onboarding Request Submitted", {
                description: `Thank you, ${data.fullName}! Your request for ${data.companyName} has been submitted successfully.`,
                duration: 6000,
            })
            reset()
        } catch (error) {
            let errorMessage = "There was an error submitting your form. Please try again later."

            if (error instanceof ApiError) {
                errorMessage = `Error ${error.status}: ${error.message}`
            }
            toast.error("Submission Failed", {
                description: errorMessage,
                duration: 6000,
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="text-center text-xl">Client Onboarding</CardTitle>
                <CardDescription className="text-center">Tell us about your project and we'll get back to you soon.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                            id="fullName"
                            {...register("fullName")}
                            placeholder="Enter your full name"
                            aria-invalid={errors.fullName ? "true" : "false"}
                        />
                        {errors.fullName && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.fullName.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="Enter your email address"
                            aria-invalid={errors.email ? "true" : "false"}
                        />
                        {errors.email && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-2">
                        <Label htmlFor="companyName">Company Name *</Label>
                        <Input
                            id="companyName"
                            {...register("companyName")}
                            placeholder="Enter your company name"
                            aria-invalid={errors.companyName ? "true" : "false"}
                        />
                        {errors.companyName && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.companyName.message}
                            </p>
                        )}
                    </div>

                    {/* Services */}
                    <div className="space-y-3">
                        <Label>Services Interested In *</Label>
                        <div className="grid grid-cols-2 gap-3">
                            {serviceOptions.map((service) => (
                                <div key={service.value} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={service.value}
                                        checked={watchedServices?.includes(service.value as any) || false}
                                        onCheckedChange={(checked) => handleServiceChange(service.value, checked as boolean)}
                                        aria-invalid={errors.services ? "true" : "false"}
                                    />
                                    <Label htmlFor={service.value} className="text-sm font-normal cursor-pointer">
                                        {service.label}
                                    </Label>
                                </div>
                            ))}
                        </div>
                        {errors.services && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.services.message}
                            </p>
                        )}
                    </div>

                    {/* Budget */}
                    <div className="space-y-2">
                        <Label htmlFor="budgetUsd">Budget (USD)</Label>
                        <Input
                            id="budgetUsd"
                            type="number"
                            min="100"
                            max="1000000"
                            {...register("budgetUsd", {
                                setValueAs: (value) => (value === "" ? undefined : Number(value)),
                            })}
                            placeholder="Enter your budget (optional)"
                            aria-invalid={errors.budgetUsd ? "true" : "false"}
                        />
                        {errors.budgetUsd && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.budgetUsd.message}
                            </p>
                        )}
                    </div>

                    {/* Project Start Date */}
                    <div className="space-y-2">
                        <Label htmlFor="projectStartDate">Project Start Date *</Label>
                        <Input
                            id="projectStartDate"
                            type="date"
                            {...register("projectStartDate")}
                            min={new Date().toISOString().split("T")[0]}
                            aria-invalid={errors.projectStartDate ? "true" : "false"}
                        />
                        {errors.projectStartDate && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.projectStartDate.message}
                            </p>
                        )}
                    </div>

                    {/* Accept Terms */}
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="acceptTerms"
                            checked={watchedAcceptTerms || false}
                            onCheckedChange={(checked) => setValue("acceptTerms", checked as boolean)}
                            aria-invalid={errors.acceptTerms ? "true" : "false"}
                        />
                        <Label htmlFor="acceptTerms" className="text-sm cursor-pointer">
                            I accept the terms and conditions *
                        </Label>
                    </div>
                    {errors.acceptTerms && (
                        <p className="text-sm text-destructive" role="alert">
                            {errors.acceptTerms.message}
                        </p>
                    )}

                    {/* Submit Button */}
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Onboarding Request"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
