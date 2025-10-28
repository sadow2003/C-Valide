import { UserButton } from '@stackframe/stack'
import Image from 'next/image'
import React from 'react'

function WorkspaceHeader() {
    return (
        <div className='p-2 px-5 flex justify-between items-center shadow-sm'>
            <Image src={'/logo.png'} alt='logo' width={400} height={400}
                className='w-[150px] h-[75px]'
            />
            <UserButton />
        </div>
    )
}

export default WorkspaceHeader