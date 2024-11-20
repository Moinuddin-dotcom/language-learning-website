import { Link } from "react-router-dom"
import heroImg from "../../sitePicture/Hero_image.avif"
import heroImg1 from "../../sitePicture/bannerImg1.jpg"
import heroImg2 from "../../sitePicture/bannerImg2.jpg"
import heroImg3 from "../../sitePicture/bannerImg3.jpg"
import 'animate.css';
// import bg from "../../sitePicture/bg.png"



const Hero = () => {
    return (
        <div
            className={"hero min-h-screen bg-gradient-to-r from-[#BCFEFE] to-[#001C44]"}>
            {/* bg-[#BCFEFE] */}
            {/* <img className="opacity-[0.5]" src='../../sitePicture/hero-bg.png' alt="" /> */}
            {/* // className="hero min-h-screen bg-{bg} bg-cover bg-no-repeat bg-center "> */}
            <div className="hero-content flex-col lg:flex-row-reverse ">
                <div>
                    <div className="carousel w-[40vw]">
                        <div id="item1" className="carousel-item w-full">
                            <img
                                src={heroImg3}
                                className="rounded-xl" />
                        </div>
                        <div id="item2" className="carousel-item w-full">
                            <img
                                src={heroImg1}
                                className="rounded-xl" />
                        </div>
                        <div id="item3" className="carousel-item w-full">
                            <img
                                src={heroImg2}
                                className="rounded-xl" />
                        </div>
                        <div id="item4" className="carousel-item w-full">
                            <img
                                src={heroImg}
                                className="rounded-xl" />
                        </div>
                    </div>
                    <div className="flex w-full justify-center gap-2 py-2">
                        <a href="#item1" className="btn btn-xs">1</a>
                        <a href="#item2" className="btn btn-xs">2</a>
                        <a href="#item3" className="btn btn-xs">3</a>
                        <a href="#item4" className="btn btn-xs">4</a>
                    </div>
                </div>
                {/* end */}
                <div>
                    <h1 className="text-5xl font-bold">Want to learn  <span className="text-orange-500 animate__animated animate__flash ">Turkish language?</span> </h1>
                    <div className="space-x-10 my-5 text-center lg:text-start">
                        {/* <button className="btn md:btn-wide bg-white border-2 hover:bg-warning">Italian</button> */}
                        <Link to={"/learning"} className="btn md:btn-wide bg-gradient-to-r from-[#0C5776] to-[#001C44] text-white border-2">Start learning Turkish</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
