import './MainPage.scss';

import Image146 from "@/assets/images/image146.png";
import Group1162 from "@/assets/images/Group1162.png"
import ArrowCircleDownLeft from "@/assets/icons/ArrowCircleDownLeft.svg";
import ArrowCircleDownRight from "@/assets/icons/ArrowCircleDownRight.svg";
import ArrowDrawRight from "@/assets/icons/ArrowDrawRight.svg"
import TeamsOfProffesionals from "@/assets/icons/TEAMSOFPROFFESIONALS.svg"
import Ellipse from "@/assets/icons/Ellipse.svg"
import TeamsMobile from "@/assets/icons/TeamsMobile.svg"

const MainPage = () => {
    return (
        <div className='main-page'>
            <section className='main-title'>
                <div className='wrapper'>
                    <h1 className="title" >
                        <span className="title__desctop">
                            <TeamsOfProffesionals className="title__line title__logo title__line--right title__line--red" />
                            <span className="title__line" >
                                DESIGN<Ellipse className="title__point" />DEVELOPMENT
                            </span>
                        </span>
                        <span className="title__mobile">
                            <TeamsMobile className="title__line title__logo title__line--right title__line--red"/>
                            <span className="title__line title__line--right title__line--red" >OF PROFFESIONALS</span>
                            <span className="title__line" >DESIGN</span>
                            <span className="title__line title__line--right" >DEVELOPMENT</span>
                        </span>
                    </h1>
                </div>
            </section>
            <section className='about'>
                <div className='wrapper about__row'>
                    <h2 className='about__title'>About us</h2>
                    <div className='about__info'>
                        <div className='about__text'>
                            <p>On the other hand, we denounce with righteous indignation and dislike men who are so beguiled</p>
                            <p>These cases are perfectly simple and easy to distinguish</p>
                        </div>
                        <div className='about__image'>
                            <img 
                                src={Image146}
                                alt='Команда за рабочим столом'
                            />
                        </div>
                    </div>
                    <div className='numbers'>
                        <div className='numbers__item'>
                            <div className='numbers__value'>
                                <span>22</span>
                            </div>
                            <div className='numbers__text'>
                                <span>SITES</span>
                            </div>
                        </div>
                        <div className='numbers__item'>
                            <div className='numbers__value'>
                                <span>4</span>
                            </div>
                            <div className='numbers__text'>
                                <span>YEARS</span>
                            </div>
                        </div>
                        <div className='numbers__item'>
                            <div className='numbers__value'>
                                <span>15</span>
                            </div>
                            <div className='numbers__text'>
                                <span>EMPLOYEES</span>
                            </div>
                        </div>
                        <div className='numbers__item'>
                            <div className='numbers__value'>
                                <span>58</span>
                            </div>
                            <div className='numbers__text'>
                                <span>PROJECTS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="reviews">
                <div className="wrapper reviews__row">
                    <h2 className="reviews__title">Reviews</h2>
                    <div className="reviews__nav">
                        <button type="button" className="reviews__arrow reviewsarrow--prev" aria-label="Предыдущий отзыв">
                            <ArrowCircleDownLeft className="reviews__arrow-icon" />
                        </button>
                        <button type="button" className="reviews__arrow reviewsarrow--next" aria-label="Следующий отзыв">
                            <ArrowCircleDownRight className="reviews__arrow-icon" />
                        </button>
                    </div>
                    <p className="reviews__text">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
                    </p>
                    <div className="reviews__client">
                        <img 
                            src={Group1162}
                            className='reviews__image'
                            alt='Абстракция'
                        />
                        <div className='reviews__client-text'>
                            <span className='reviews__client-name'>Ivanov Ivan</span>
                            <p className='reviews__client-description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                        </div>
                    </div>
                    <a href="#" className="reviews__more">READ MORE</a>
                    <div className='reviews__pagination pagination' />
                </div>
            </section>
            <section className='services'>
                <div className='wrapper services__wrapper'>
                    <div className="services__tabs">
                        <div className="tabs__list">
                            <button className='tabs__item tabs__item--active'>DEV</button>
                            <button className='tabs__item'>DESIGN</button>
                            <button className='tabs__item'>DESIGN</button>
                            <button className='tabs__item'>DESIGN</button>
                            <button className='tabs__item'>DESIGN</button>
                            <button className='tabs__item'>DESIGN</button>
                            <button className='tabs__item'>DESIGN</button>
                        </div>
                        <div className='services__pagination pagination' />  
                    </div>
                    <div className='service__list'>
                        <div className='service'>
                        <div className='service__info'>
                            <a href="#" className='service__link'>
                                <span>DEV</span>
                                <ArrowDrawRight className='service__link-icon' />
                            </a>
                            <p className='service__description'>
                                Разрабатываем эффективные сайты <br className='service__break--mobile' /> и веб-сервисы основанные <br className='service__break--desctop' />
                                на аналитике рынка, трендах и бизнес-процессах клиента
                            </p>
                        </div>
                        <div className="service__details">
                            <div className="service__item">
                                <h6 className="service__name">Sites</h6>
                                <ul className="service__metric">
                                    <li>from 1.5 months</li>
                                    <li>from 5 000$</li>
                                </ul>
                            </div>
                            <div className="service__item">
                                <h6 className="service__name">Apps</h6>
                                <ul className="service__metric">
                                    <li>from 3 months</li>
                                    <li>from 50 000$</li>
                                </ul>
                            </div>
                            <div className="service__item">
                                <h6 className="service__name">CRM</h6>
                                <ul className="service__metric">
                                    <li>from 2 months</li>
                                    <li>from 10 000$</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className='service'>
                            <div className='service__info'>
                                <a href="#" className='service__link'>
                                    <span>DESIGN</span>
                                    <ArrowDrawRight className='service__link-icon' />
                                </a>
                                <p className='service__description'>
                                    Выстраиваем коммуникацию клиента с аудиторией с помощью <br /> 
                                    точного позиционирования и современного визуала
                                </p>
                            </div>
                            <div className="service__details">
                                <div className="service__item">
                                    <h6 className="service__name">Identity</h6>
                                    <ul className="service__metric">
                                        <li>from 1.5 months</li>
                                        <li>from 5 000$</li>
                                    </ul>
                                </div>
                                <div className="service__item">
                                    <h6 className="service__name">Presentation</h6>
                                    <ul className="service__metric">
                                        <li>from 1 weeks</li>
                                        <li>from 2 000$</li>
                                    </ul>
                                </div>
                                <div className="service__item">
                                    <h6 className="service__name">Polygraphy</h6>
                                    <ul className="service__metric">
                                        <li>from 1 months</li>
                                        <li>from 2 000$</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default MainPage;