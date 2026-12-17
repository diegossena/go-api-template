import React from 'react'
import { Link, Outlet } from 'react-router'
import clsx from 'clsx'
import * as I from 'components/Icons'
const Layout: React.FC = () => {
  return (
    <div
      className={clsx('bg-[#f1f1f1]')}
    >
      <header
        className={clsx(
          'max-w-6xl', 'h-14',
          'mx-auto', 'px-3', 'gap-3',
          'flex', 'items-center',
          'bg-white',
        )}
      >
        <Link
          to="/"
          title="Ir para a página inicial"
          className={clsx(
            'w-auto', 'h-full',
            'aspect-square', 'bg-tmi-logo', 'bg-cover', 'bg-center', 'bg-no-repeat'
          )}
        >
          <span className="sr-only">Página Inicial</span>
        </Link>
        <h2 className="text-base text-[#4f4f4f]">TMI Tecnologia</h2>
      </header>
      <nav className={clsx('bg-[#214EB8]', 'h-11')}>
        <div
          className={clsx(
            'max-w-6xl', 'h-full', 'mx-auto', 'px-3', 'text-white',
            'flex', 'gap-4', 'justify-around', 'lg:justify-start'
          )}
        >
          <Link
            to="/"
            className={clsx('flex', 'items-center', 'gap-2', 'p-2', 'hover:bg-[#174a8c]')}
          >
            <I.IoHomeOutline className="text-2xl" />
            <span className="text-sm leading-0">INÍCIO</span>
          </Link>
          <Link
            to="/"
            className={clsx('flex', 'items-center', 'gap-2', 'p-2', 'hover:bg-[#174a8c]')}
          >
            <I.CheckIcon className="text-2xl" />
            <span className="text-sm leading-0">CHAMADOS</span>
          </Link>
          <Link
            to="/"
            className={clsx('flex', 'items-center', 'gap-2', 'p-2', 'hover:bg-[#174a8c]')}
          >
            <I.CheckIcon className="text-2xl" />
            <span className="text-sm leading-0">COMPRAS</span>
          </Link>
          <Link
            to="/"
            className={clsx('flex', 'items-center', 'gap-2', 'p-2', 'hover:bg-[#174a8c]')}
          >
            <I.CheckIcon className="text-2xl" />
            <span className="text-sm leading-0">FINANCEIRO</span>
          </Link>
        </div>
      </nav>
      <main className={clsx('max-w-6xl', 'mx-auto', 'bg-white', 'min-h-screen')}>
        <Outlet />
      </main>
    </div>
  )
}
export default Layout