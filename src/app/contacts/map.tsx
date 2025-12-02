"use client";
import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import c from "./contacts.module.scss";

export const Yamap = ({
  data: { latitude, longitude, schedules, address },
}: {
  data: {
    name: string;
    address: string;
    latitude: string;
    longitude: string;
    comment: string;
    schedules: Array<{
      id: number;
      organization_id: number;
      schedule_type_id: number;
      days: string;
      time_from: string;
      time_to: string;
    }>;

    name_with_year: string;
  };
}) => {
  return (
    <div className={c.map}>
      <YMaps
        query={{
          lang: "ru_RU",
          apikey: "1ac61b8a-843f-454f-abd8-a651a3c60f00",
          load: "package.full",
        }}
      >
        <Map
          options={{ suppressMapOpenBlock: true, copyrightLogoVisible: false }}
          defaultState={{
            center: [Number(latitude), Number(longitude)],
            zoom: 12,
          }}
          state={{ center: [Number(latitude), Number(longitude)], zoom: 12 }}
          width="100%"
          height="600px"
        >
          <div className={c.mapInfo}>
            <p className={c.mapAdress}>{address}</p>
            <p className={c.mapDelivery}>Магазин для самовывоза</p>
            {schedules.map((sc) => (
              <p className={c.mapTime1} key={sc.id}>
                {sc.days}: {sc.time_from}-{sc.time_to}
              </p>
            ))}
          </div>
          <Placemark
            key={123}
            geometry={[Number(latitude), Number(longitude)]}
            properties={{
              hintContent: "Магазин для самовывоза",
            }}
            // options={{
            //   iconLayout: "default#image",
            //   iconImageHref: "/icons-map/icon-location.svg",
            //   // iconImageSize: [32, 32],
            //   // iconOffset: [-16, -16],
            // }}
          />
        </Map>
      </YMaps>
    </div>
  );
};
