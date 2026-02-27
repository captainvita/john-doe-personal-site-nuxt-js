/**
 * Tailwind CSS Configuration
 *
 * Design tokens: purple brand gradient (#5e03fc → #8803fc),
 * off-white background, and customized prose typography.
 */
import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

export default <Partial<Config>>{
    content: ['./app/**/*.vue', './content/**/*.md'],
    theme: {
        extend: {
            colors: {
                background: '#FAFAFA',
                accent: '#5e03fc',
                'accent-light': '#8803fc',
                card: '#FFFFFF',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
            },
            typography: (theme: any) => ({
                DEFAULT: {
                    css: {
                        a: {
                            color: theme('colors.accent'),
                            textDecorationThickness: '1px',
                            textUnderlineOffset: '4px',
                            '&:hover': {
                                color: theme('colors.accent-light'),
                                textDecorationColor: theme('colors.accent'),
                            },
                        },
                    },
                },
            }),
        },
    },
    plugins: [typography],
}
