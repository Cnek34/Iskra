import './MainPage.scss';
import { useRef, useState } from 'react';
import { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import type { SwiperOptions } from 'swiper/types';

import { servicesData, reviewsData} from "@/shared/mockData";
import ServiceItem from "@/components/ServiceItem";
import UnderlineLink from "@/shared/ui/UnderlineLink";
import SliderPagination from "@/shared/ui/SliderPagination";

import { NumbersAnimation, NumbersColumn, AnimatedCounter } from "@/animations/slideDownNumbers";
import { RevealTitleAnimation, RevealTitleRow } from "@/animations/RevealTitle";
import RevealSection from "@/animations/RevealSection";

import Image146 from "@/assets/images/image146.png";
import Group1162 from "@/assets/images/Group1162.png"
import ArrowCircleDownLeft from "@/assets/icons/ArrowCircleDownLeft.svg";
import ArrowCircleDownRight from "@/assets/icons/ArrowCircleDownRight.svg";
import TeamsOfProffesionals from "@/assets/icons/TEAMSOFPROFFESIONALS.svg"
import Ellipse from "@/assets/icons/Ellipse.svg"
import TeamsMobile from "@/assets/icons/TeamsMobile.svg"

const reviewSliderConfig: SwiperOptions = {
    modules: [Navigation, Pagination, EffectFade],
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },
    speed: 500,
    slidesPerView: 1,
    simulateTouch: false,
    navigation: {
        prevEl: '.reviews__arrow--prev',
        nextEl: '.reviews__arrow--next'
    },
    pagination: {
        clickable: true,
        el: '.reviews__pagination',
        bulletClass: 'slider-pagination__bullet',
        bulletActiveClass: 'slider-pagination__bullet--active'
    }
}

const serviceSliderConfig: SwiperOptions = {
    modules: [Pagination, EffectFade],
    effect: 'fade',
    fadeEffect: {
        crossFade: true,
    },
    speed: 500,
    slidesPerView: 1,
    simulateTouch: false,
    pagination: {
        clickable: true,
        el: '.services__pagination',
        bulletClass: 'slider-pagination__bullet',
        bulletActiveClass: 'slider-pagination__bullet--active'
    }
}

const MainPage = () => {
    const isMobile = window.matchMedia('(max-width: 530px)').matches;

    const swiperRef = useRef<SwiperType | null>(null);
    const tabsRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);


    return (
        <div className='main-page'>
            <section className='main-title'>
                <div className='wrapper'>
                    <h1 className="title" >
                        <RevealTitleAnimation className="title__desctop">
                            <RevealTitleRow>
                                <TeamsOfProffesionals className="title__line title__logo title__line--right title__line--red" />
                            </RevealTitleRow>
                            <RevealTitleRow>
                                <span className="title__line" >DESIGN<Ellipse className="title__point" />DEVELOPMENT</span>
                            </RevealTitleRow>
                        </RevealTitleAnimation>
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
                    <RevealSection className='about__info' duration={1.8} offset={45}>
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
                    </RevealSection>
                    <NumbersAnimation 
                        className='numbers'
                    >
                        <NumbersColumn  className='numbers__item'>
                            <div className='numbers__value'>
                                <AnimatedCounter to={22} />
                            </div>
                            <div className='numbers__text'>
                                <span>SITES</span>
                            </div>
                        </NumbersColumn >
                        <NumbersColumn  className='numbers__item'>
                            <div className='numbers__value'>
                                <AnimatedCounter to={4} />
                            </div>
                            <div className='numbers__text'>
                                <span>YEARS</span>
                            </div>
                        </NumbersColumn >
                        <NumbersColumn  className='numbers__item'>
                            <div className='numbers__value'>
                                <AnimatedCounter to={15} />
                            </div>
                            <div className='numbers__text'>
                                <span>EMPLOYEES</span>
                            </div>
                        </NumbersColumn >
                        <NumbersColumn  className='numbers__item'>
                            <div className='numbers__value'>
                                <AnimatedCounter to={58} />
                            </div>
                            <div className='numbers__text'>
                                <span>PROJECTS</span>
                            </div>
                        </NumbersColumn >
                    </NumbersAnimation>
                </div>
            </section>
            <RevealSection className="reviews">
                <div className="wrapper reviews__row">
                    <h2 className="reviews__title">Reviews</h2>
                    <div className="reviews__nav">
                        <button type="button" className="reviews__arrow reviews__arrow--prev" aria-label="Предыдущий отзыв">
                            <ArrowCircleDownLeft className="reviews__arrow-icon" />
                        </button>
                        <button type="button" className="reviews__arrow reviews__arrow--next" aria-label="Следующий отзыв">
                            <ArrowCircleDownRight className="reviews__arrow-icon" />
                        </button>
                    </div>
                    <Swiper className="reviews__slider" {...reviewSliderConfig}>
                        {reviewsData.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div className="reviews__slide">
                                    <p className="reviews__text">{item.text}</p>
                                    <div className="reviews__client">
                                        <img 
                                            src={Group1162}
                                            className='reviews__image'
                                            alt='Абстракция'
                                        />
                                        <div className='reviews__client-text'>
                                            <span className='reviews__client-name'>{item.author.name}</span>
                                            <p className='reviews__client-description'>{item.author.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <UnderlineLink href="#">READ MORE</UnderlineLink>
                    <SliderPagination className='reviews__pagination' /> 
                </div>
            </RevealSection>
            <RevealSection className='services'>
                <div className='wrapper services__wrapper'>
                    <div className="services__tabs">
                        <div className="tabs__list" ref={tabsRef}>
                            {servicesData.map((item, index) => (
                                <button
                                    key={item.id} 
                                    className={`tabs__item ${index === activeIndex ? 'tabs__item--active' : '' }`}
                                    onClick={() => swiperRef.current?.slideTo(index)}
                                >
                                    {item.title}
                                </button>
                            ))}
                        </div>
                        <SliderPagination className='services__pagination' /> 
                    </div>
                    <div className='service__list'>
                        {isMobile ? (
                            <Swiper 
                                className="service__slider"
                                onSwiper={(swiper) => (swiperRef.current = swiper)}
                                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                                {...serviceSliderConfig}
                            >
                                {servicesData.map((item) => (
                                    <SwiperSlide key={item.id}>
                                        <ServiceItem item={item} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        ) : (
                            servicesData.map((item) => (
                                <ServiceItem key={item.id} item={item} />
                            ))
                        )}
                    </div>
                </div>
            </RevealSection>
        </div>
    )
}

export default MainPage;