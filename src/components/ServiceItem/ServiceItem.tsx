import { FC } from 'react';
import "./ServiceItem.scss";
import { ServiceItemProps } from "./type";
import ArrowLink from "@/shared/ui/ArrowLink";

const ServiceItem: FC<ServiceItemProps> = ({ item }) => {
    return (
        <div className='service'>
            <div className='service__info'>
                <ArrowLink href="#">{item.title}</ArrowLink>
                <p className='service__description'>{item.description}</p>
            </div>
            <div className="service__details">
                <div className="service__column">
                    <h6 className="service__name">{item.columns[0].title}</h6>
                    <ul className="service__metric">
                        <li>{item.columns[0].time}</li>
                        <li>{item.columns[0].price}</li>
                    </ul>
                </div>
                <div className="service__column">
                    <h6 className="service__name">{item.columns[1].title}</h6>
                    <ul className="service__metric">
                        <li>{item.columns[1].time}</li>
                        <li>{item.columns[1].price}</li>
                    </ul>
                </div>
                <div className="service__column">
                    <h6 className="service__name">{item.columns[2].title}</h6>
                    <ul className="service__metric">
                        <li>{item.columns[2].time}</li>
                        <li>{item.columns[2].price}</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default ServiceItem;