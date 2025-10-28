"use client"
import { WorkspaceMenu } from '@/services/Options'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'


function Sidebar() {

    const path = usePathname();
    const router = useRouter();
    console.log(path)

    return (
        <div className='h-screen shadow-sm p-2 bg-purple-50'>
            {WorkspaceMenu.map((menu, index) => (
                <div key={index} className={`p-2 flex items-center flex-col mb-4
                group hover:bg-purple-100 rounded-xl cursor-pointer
                ${menu.path == path && 'bg-purple-100'}
                `}
                    onClick={() => router.push(menu.path)}
                >
                    <menu.icon className={`group-hover:text-green-700 ${menu.path == path && 'bg-purple-100'}`} strokeWidth={1.5} />
                    <h2 className={`text-sm group-hover:text-green-700  ${menu.path == path && 'bg-purple-100'}`}>{menu.name}</h2>
                </div>
            ))}
        </div>
    )
}

export default Sidebar