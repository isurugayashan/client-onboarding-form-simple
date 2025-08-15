import type { OnboardingFormData } from "./validation"

export class ApiError extends Error {
    constructor(
        public status: number,
        message: string,
    ) {
        super(message)
        this.name = "ApiError"
    }
}

export async function submitOnboardingForm(data: OnboardingFormData): Promise<void> {
    const apiUrl = process.env.NEXT_PUBLIC_ONBOARD_URL || "https://example.com/api/onboard"

    const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    })

    if (!response.ok) {
        const errorText = await response.text().catch(() => "Unknown error")
        throw new ApiError(response.status, `Failed to submit form: ${errorText}`)
    }
}
