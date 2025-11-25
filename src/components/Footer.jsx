/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';

import iconPay1 from "../assets/images/icons/icon-pay-01.png";
import iconPay2 from "../assets/images/icons/icon-pay-02.png";
import iconPay3 from "../assets/images/icons/icon-pay-03.png";
import iconPay4 from "../assets/images/icons/icon-pay-04.png";
import iconPay5 from "../assets/images/icons/icon-pay-05.png";

import "../styles/util.css";
import "../styles/main.css";



const Footer = () => {


  return (
    <div>
    {/* Footer */}
      <footer className="bg3 p-t-75 p-b-32">
        <div className="container">
          <div className="row">
            <div className="col-sm-6 col-lg-3 p-b-50">
              <h4 className="stext-301 cl0 p-b-30">
                Categories
              </h4>

              <ul>
                <li className="p-b-10">
                  <a href="/product" className="stext-107 cl7 hov-cl1 trans-04">
                    Women
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="/product" className="stext-107 cl7 hov-cl1 trans-04">
                    Men
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="/product" className="stext-107 cl7 hov-cl1 trans-04">
                    Shoes
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="/product" className="stext-107 cl7 hov-cl1 trans-04">
                    Watches
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-sm-6 col-lg-3 p-b-50">
              <h4 className="stext-301 cl0 p-b-30">
                Help
              </h4>

              <ul>
                <li className="p-b-10">
                  <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                    Track Order
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="#" className="stext-107 cl7 hov-cl1 trans-04">
                    Returns 
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="/shoping-cart" className="stext-107 cl7 hov-cl1 trans-04">
                    Shipping
                  </a>
                </li>

                <li className="p-b-10">
                  <a href="/help-faq" className="stext-107 cl7 hov-cl1 trans-04">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-sm-6 col-lg-3 p-b-50">
              <h4 className="stext-301 cl0 p-b-30">
                GET IN TOUCH
              </h4>

              <p className="stext-107 cl7 size-201">
                Any questions? Let us know in store at 8th floor, 379 Hudson St, New York, NY 10018 or call us on (+1) 96 716 6879
              </p>

              <div className="p-t-27">
                <a href="https://www.facebook.com/" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                  <i className="fa fa-facebook"></i>
                </a>

                <a href="https://www.instagram.com/" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                  <i className="fa fa-instagram"></i>
                </a>

                <a href="https://www.pinterest.com/#top" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                  <i className="fa fa-pinterest-p"></i>
                </a>
                <a href="https://www.twitter.com/#top" className="fs-18 cl7 hov-cl1 trans-04 m-r-16">
                  <i className="fa fa-twitter"></i>
                </a>
              </div>
            </div>

            <div className="col-sm-6 col-lg-3 p-b-50">
              <h4 className="stext-301 cl0 p-b-30">
                Newsletter
              </h4>

              <form>
                <div className="wrap-input1 w-full p-b-4">
                  <input className="input1 bg-none plh1 stext-107 cl7" type="text" name="email" placeholder="email@example.com" />
                  <div className="focus-input1 trans-04"></div>
                </div>

                <div className="p-t-18">
                  <button className="flex-c-m stext-101 cl0 size-103 bg1 bor1 hov-btn2 p-lr-15 trans-04">
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="p-t-40">
            <div className="flex-c-m flex-w p-b-18">
              <a href="#" className="m-all-1">
                <img src={iconPay1} alt="ICON-PAY" />
              </a>

              <a href="#" className="m-all-1">
                <img src={iconPay2} alt="ICON-PAY" />
              </a>

              <a href="#" className="m-all-1">
                <img src={iconPay3} alt="ICON-PAY" />
              </a>

              <a href="#" className="m-all-1">
                <img src={iconPay4} alt="ICON-PAY" />
              </a>

              <a href="#" className="m-all-1">
                <img src={iconPay5} alt="ICON-PAY" />
              </a>
            </div>

            <p className="stext-107 cl6 txt-center">
              Copyright &copy;{new Date().getFullYear()} All rights reserved | Made with <i className="fa fa-heart-o" aria-hidden="true"></i> by <a href="#" target="_blank" rel="noreferrer">COZA STORE</a>
            </p>
            <p className="stext-107 cl6 txt-center">
              By signing in, you agree to our{' '} <a href="/terms-privacy" target="_blank" rel="noreferrer">Terms of Service</a> and <a href="/terms-privacy" target="_blank" rel="noreferrer">Privacy Policy</a>
            </p>
          </div>
        </div>
      </footer>

    {/* Back to top */}
    <div className="btn-back-to-top" id="myBtn">
        <span className="symbol-btn-back-to-top">
          <i className="zmdi zmdi-chevron-up"></i>
        </span>
      </div>
    </div>
  );
};

export default Footer;
