// src/routes/contact/+page.server.js./auth/$types
import supabase from '$lib/supabase'
import { fail, redirect } from '@sveltejs/kit'

export const actions = {
  default: async ({ request }) => {
    // Reading fields from the form submission
    const formData = await request.formData()
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    // Check for missing fields
    if (!password || !email) {
      // Return a 400 Bad Request status
      return fail(400, { message: `Stop editing website's code, please` })
    }

    // Sign In
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      // Return a 400 Bad Request status
      return fail(400, { message: 'Wrong email or password' })
    }

    // Redirect the user after a successful submission
    // 303 See Other
    throw redirect(303, '/') // Redirect to home page (Courses for a student, Dashboard for a lecturer)
  }
}
