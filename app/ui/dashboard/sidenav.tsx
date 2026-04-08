import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';
import AcmeLogo from '@/app/ui/acme-logo';
import { PowerIcon } from '@heroicons/react/24/outline';

export default function SideNav() {
  return (
    <div className='h-full flex flex-col px-3 py-4 md:px-2'>
      <Link
        href='/'
        className='bg-blue-600 rounded-md p-4 h-20 mb-2 flex items-end justify-start md:h-40'
      >
        <div className='w-32 text-white'>
          <AcmeLogo />
        </div>
      </Link>
      <div className='flex grow flex-row space-x-2 md:flex-col md:space-x-0 md:space-y-2'>
        <NavLinks/>
        <div className='hidden h-auto w-full md:block grow rounded-md bg-gray-50'></div>
        <form>
          <button className='flex items-center justify-center w-full h-[48px] grow gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3'>
            <PowerIcon className='w-6' />
            <div className='hidden md:block'>Sign Out</div>
          </button>
        </form>
      </div>
    </div>
  );
}
