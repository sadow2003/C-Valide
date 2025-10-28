import React from 'react'
import WorkspaceHeader from './_components/WorkspaceHeader'
import Sidebar from './_components/Sidebar'
import TopNav from './_components/TopNav'

function Layout({ children }) {
    return (
        <div>
            <WorkspaceHeader />
            <TopNav/>
            <div className='flex'>
                <Sidebar />
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    )
}

export default Layout