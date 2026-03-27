import React from "react";
import './DescriptionBox.css'

const DescriptionBox = () => {
    return(
        <div className="descriptionbox">
                <div className="descriptionbox-navigator">
                    <div className="descriptionbox-nav-box">Description</div>
                    <div className="descriptionbox-nav-box fade">Reviews (122)</div>
                </div>
                <div className="descriptionbox-description">
                    <p>An e-commerce website is an online platform that facilitate buying and selling of products or services over the internet. It serves as an virtual marketplace where businesses and individuals showcase their products, interact with customers, and conduct transcations without the need for a physical presence. E-commerce websites have gained immense popularity due to their convinient accessibility, and the global reach they offer.</p>

                    <p>
                        E-commerce websites typically display products or services and a detailed descriptions, images, prices, and any available varaiables (e.g., sizes, colors). Each product usually has its own dedication with relevant information.
                    </p>
                </div>
        </div>
    )
}

export default DescriptionBox