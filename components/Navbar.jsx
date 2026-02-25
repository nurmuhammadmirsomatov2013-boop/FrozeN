import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Navbar = () => {
  const { t, i18n } = useTranslation()
  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value)
  }
  return (
    <div className='flex justify-between items-center p-10 bg-blue-500 text-white'>
       <Link to='/' ><h1 className='font-bold text-2xl'>MyShop</h1></Link>
        <ul className='flex gap-6 text-xl'>
            <Link to='/products'>{t('product')}</Link>
            <Link to='/admin'>{t('admin')}</Link>
        </ul>
        <div className='flex gap-4'>
          <button className='border-2 border-white rounded-xl py-2 px-6'>{t('login')}</button>
          <select onChange={changeLanguage} value={i18n.language}
            className='bg-transparent border-2 rounded-xl border-white text-white'
          >
            <option value="en" className='text-black'>English</option>
            <option value="ru" className='text-black'>Russian</option>
            <option value="uz" className='text-black'>Uzbek</option>
          </select>
        </div>

    </div>
  )
}

export default Navbar

