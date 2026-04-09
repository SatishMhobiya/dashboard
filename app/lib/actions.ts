'use server'

export async function createInvoice(formData: FormData) {
    const rawFormData = {
        customerId: formData.get('customerId'),
        status: formData.get('status'),
        amount: formData.get('amount')
    }
    console.log(rawFormData)
}