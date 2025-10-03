import profile from './profile.jpg'

export default function Header(){
    return(
        <header>
            <img src={profile}/>
            <h1>Pockyee</h1>
            <span>Hobbyist Coder</span>
            <p>pockyee.com</p>
            <div className='buttons'>
                <button><i className="fa-solid fa-envelope"></i> Email</button>
                <button><i className="fa-brands fa-linkedin"></i> LinkedIn</button>
            </div>
        </header>
    )
}