export default function Header(){
    return (
        <header>
            <div class="logo">
                <img src="./images/1.svg" alt="" />
                <h4>Christmas</h4>
            </div>
            <div class="list">
                <ul>
                    <li style={{color: 'red'}}><a href="/">Home</a></li>
                    <li><a href="/">Celebrate</a></li>
                    <li><a href="/">Gifts</a></li>
                    <li><a href="/">New</a></li>
                </ul>
                <i class="fa-regular fa-moon"></i>
                <i class="fa-solid fa-bars"></i>
            </div>
        </header>
    )
}