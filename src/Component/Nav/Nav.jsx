import { useEffect, useRef, useState } from 'react'
import { IoLogOut, IoMenu, IoSettings } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import './Nav.css'
import { Link, useNavigate } from "react-router-dom";
import { costumersImage, users } from '../Assets/assets';
const Nav = () => {
    const [ActiveLink, setActiveLink] = useState('home')
    const [isMenuActive, setIsMenuActive] = useState(false)
    const [windoWidth, setWindowWidth] = useState(window.innerWidth)
    const [signMode, setsignMode] = useState('sign in')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirm: '',
    })
    const navigate=useNavigate()
    const [isDropDownOpen,setIsDropDownOpen]=useState(false)
    const navRer = useRef()
    const menuRef = useRef()
    const signRef = useRef()
    const dropContentRef = useRef()
    const dropBtnRef = useRef()
    const user=users.find(user=>user.id===1)
    //التحكم بالناف بار
    useEffect(() => {
        const navBar = navRer.current
        const navHeight = navBar.offsetHeight
        const scrollHandel = () => {
            if (window.pageYOffset < navHeight) {
                navBar.style.top = -window.pageYOffset + 'px'
                navBar.classList.remove('nav-scroll')
            }
            else {
                navBar.style.top = 0
                navBar.classList.add('nav-scroll')
            }
        }
        window.addEventListener('scroll', scrollHandel)
        return () => {
            window.removeEventListener('scroll', scrollHandel)
        }
    }, [window.pageYOffset])

    //اضافة القائمة وازالتها
    const menuToggle = () => {
        setIsMenuActive(prev => !isMenuActive)
        menuRef.current.classList.toggle('active')
    }
    //ازالة القائمة عند تحرك  السكرل بار
    useEffect(() => {
        const scrollHandle = () => {
            setIsMenuActive(prev => false)
            menuRef.current.classList.remove('active')
        }
        window.addEventListener('scroll', scrollHandle)

        return () => {
            window.removeEventListener('scroll', scrollHandle)

        }
    })

    //formData handle
    const changeHandle = (event) => {
        setFormData({
            [event.target.name]: event.target.value
        })
    }
    //formData subnit
    const submitHandle = (event) => {
        event.preventDefault()
        alert(formData.email)
        setFormData({
            name: '',
            email: '',
            password: '',
            confirm: '',
        })
    }

    //dropdown 
    useEffect(()=>{
        const handleClicOutside=(event)=>{
            if(
              dropContentRef.current&&
              !dropContentRef.current.contains(event.target)&&
              !dropBtnRef.current.contains(event.target)
            ){
             setIsDropDownOpen(false)
            }
        }
        document.addEventListener('click',handleClicOutside)
        return()=>{
            document.removeEventListener('click',handleClicOutside)
        }
    },[])

    //move to path
    const moveToPage=(url)=>{
        navigate(url)
    }
    return (
        <div>
            <nav className="nav-bar" ref={navRer}>
                <div className="nav-bar-container">
                    <div className="nav-bar-content">
                        <div className="left-content">
                            <a className="nav-logo">
                                <span className="icon"></span>
                                <h1>Fitness<span>4</span>u</h1>
                            </a>
                        </div>
                        <div className="right-content">
                            <ul className="nav-menu" ref={menuRef}>
                                <Link to='/'><li className={ActiveLink === 'home' ? 'nav-menu-link active' : 'nav-menu-link'} onClick={() => { setActiveLink('home') }}>home</li></Link>
                                <Link to='exersices'><li className={ActiveLink === 'exercises' ? 'nav-menu-link active' : 'nav-menu-link'} onClick={() => { setActiveLink('exercises') }}>exercises</li></Link>
                                <Link to='workout-plans'><li className={ActiveLink === 'workout plans' ? 'nav-menu-link active' : 'nav-menu-link'} onClick={() => { setActiveLink('workout plans') }}>workout plans</li></Link>
                                <Link to='nutrition'><li className={ActiveLink === 'nutrition' ? 'nav-menu-link active' : 'nav-menu-link'} onClick={() => { setActiveLink('nutrition') }}>nutrition</li></Link>
                                <Link to='contact-us'><li className={ActiveLink === 'contact' ? 'nav-menu-link active' : 'nav-menu-link'} onClick={() => { setActiveLink('contact') }}>contact</li></Link>
                            </ul>
                            <div className="nav-btns">
                                <button type="button" className='sign-btn' onClick={() => { signRef.current.classList.add('active') }}>sign in</button>
                                <div className='user-dropdown'>
                                    <button type="button" className='dropdown-btn' ref={dropBtnRef} onClick={() => {setIsDropDownOpen(prev=>!prev) }}>
                                        <div className='user-image'>
                                            <img src={user.image} alt="" />
                                            <span className='dot'></span>
                                        </div>
                                    </button>

                                   {isDropDownOpen && <div className='dropdown-content' ref={dropContentRef}>
                                        <div className='header'>
                                            <div className='user-image'>
                                                <img src={user.image} alt="" />
                                            </div>
                                            <div>
                                                <h1>{user.name}</h1>
                                                <p>{user.email}</p>
                                            </div>
                                        </div>
                                        <hr />
                                        <ul className='user-actions-menu'>
                                            <li className='menu-item' onClick={()=>moveToPage('/my-profile')}>my profile</li>
                                            <li className='menu-item' onClick={()=>moveToPage('/my-nutrition-system')}>my nutrition system</li>
                                            <li className='menu-item' onClick={()=>moveToPage('/my-exercises-system')}>my training plans</li>
                                            <li className='menu-item'>log out</li>
                                        </ul>
                                    </div>}
                                </div>
                                <button type="button" className='menu-btn' onClick={menuToggle}>{isMenuActive ? <IoClose /> : <IoMenu />}</button>
                            </div>

                        </div>
                    </div>
                </div>
            </nav>
            <div className='sign-area' ref={signRef}>
                <div className='sign-box'>
                    <div className='header'>
                        <h1>{signMode}</h1>
                        <button type="" className='close' onClick={() => { signRef.current.classList.remove('active') }}><IoClose /></button>
                    </div>
                    <hr />
                    <form className='sign-form' onSubmit={submitHandle}>
                        {signMode === 'sign up' && <input type="text" name="name" value={formData.name} placeholder='Enter Name' onChange={changeHandle} />}
                        <input type="email" name="email" value={formData.email} placeholder='Enter Email' onChange={changeHandle} />
                        <input type="password" name="password" value={formData.password} placeholder='Enter Password' onChange={changeHandle} />
                        {signMode === 'sign up' && <input type="text" name="confirm" value={formData.confirm} placeholder='Confirm Password' onChange={changeHandle} />}
                        <button type="submit">{signMode}</button>
                    </form>
                    {signMode === 'sign in' ? <p>Dont have an acount? <span onClick={() => { setsignMode('sign up') }}>create on</span></p> : <p>Already have an acount? <span onClick={() => { setsignMode('sign in') }}>sign in</span></p>}
                </div>

            </div>
        </div>

    )
}
export default Nav