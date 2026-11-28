// Faz os links e botões do Material UI navegarem pelo React Router (sem recarregar a página).
// Links externos (http, mailto, tel) e com target continuam sendo <a> comuns.

import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link as RouterLink } from 'react-router'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }

const externo = (href: string) => /^(https?:|mailto:|tel:|#)/.test(href)

export const LinkBehavior = forwardRef<HTMLAnchorElement, Props>(function LinkBehavior({ href = '', ...props }, ref) {
  if (externo(href) || props.target) return <a ref={ref} href={href} {...props} />
  return <RouterLink ref={ref} to={href} {...props} />
})
