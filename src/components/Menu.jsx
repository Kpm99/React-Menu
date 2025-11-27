import React from "react";

const Menu = ({ i }) => {
  return (
    <section>
      <div className="menu-item ">
        <img src={i.img} className="img" />
        <div className="item-info">
          <header>
            <h5 className="">{i.title}</h5>
            <p className="item-price">${i.price}</p>
          </header>
          <p className="text text-small item-text">{i.desc}</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
