// import Image from 'next/image';
import React from 'react';
const basePath = '/Obelisco-V2';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

import CodeBox from '@/components/CodeBox';
// import LinkClient from '@/components/LinkClient';
import Tabs from '@/components/Tabs';
import ComponentHeader from '@/components/Template/ComponentHeader';

import { BLOQUE_INSTITUCIONAL, BLOQUE_INSTITUCIONAL_SIN_MULTIMEDIA } from './code-views';

const ZoomContainer = ({ children }: React.PropsWithChildren) => <div style={{ zoom: 0.5 }}>{children}</div>;

const InstitutionalBlockDocs: React.FC = () => {
  const SECTIONS_DEV = [
    {
      title: 'Bloque Institucional',
      firstTitle: true,
      content: (
        <>
          <CodeBox codeHTML={BLOQUE_INSTITUCIONAL}>
            <div className="container">
              <ZoomContainer>
                <div className="bloque-institucional-dic">
                  <div className="row">
                    <div className="col-auto img-autoridad">
                      <img
                        src={`${basePath}/images/bloque_institucional/avatar_autoridad_1.svg`}
                        alt="Avatar de la autoridad"
                        className="bloque-institucional-img"
                      />
                    </div>
                    <div className="col-2 datos-personales">
                      <div className="bloque-institucional-autoridad">
                        <p className="headline-lg">César Ángel Torres</p>
                        <p className="text-md mb-0">
                          Jefe de Unidad de Relaciones Federales y Vinculación Interjurisdiccional (URFVI)
                        </p>
                        <a
                          className="access mt-2"
                          href="#"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ marginBottom: '32px' }}
                        >
                          Ir al perfil completo
                        </a>
                      </div>
                      <div className="bloque-institucional-redes">
                        <p className="headline-sm mb-2">Redes sociales</p>
                        <div className="iconos-redes">
                          <a href="http://">
                            <i className="o-icon bxl bx-facebook-circle"></i>
                          </a>
                          <a href="http://">
                            <i className="o-icon bxl bx-instagram-alt"></i>
                          </a>
                          <a href="http://">
                            <i className="o-icon bxl bx-twitter-x"></i>
                          </a>
                          <a href="http://">
                            <i className="o-icon bxl bx-youtube"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="row">
                        <div className="col-6 contacto">
                          <p className="headline-lg">Contacto</p>
                          <p className="text-sm mb-0">Teléfono</p>
                          <a href="tel:1160650510">(11) 6065-0510</a>
                          <p className="text-sm mt-2 mb-0">Mail</p>
                          <a href="mailto:cesarangeltorres@buenosaires.gob.ar">
                            cesarangeltorres@buenosaires.gob.ar
                          </a>{' '}
                        </div>
                        <div className="col-6 direcciones">
                          <p className="headline-lg">Direcciones</p>
                          <p className="text-md fw-semibold mb-2">Sede San Nicolás</p>
                          <a
                            className="external mb-2"
                            href="https://www.google.com/maps/place/Uruguay+753,+C1015ABO+Cdad.+Aut%C3%B3noma+de+Buenos+Aires/@-34.5999208,-58.3890092,17z/data=!3m1!4b1!4m10!1m2!2m1!1suruguay+753!3m6!1s0x95bccac773a4577f:0x3e7ff471795a796b!8m2!3d-34.5999208!4d-58.3864289!15sCgt1cnVndWF5IDc1M5IBCnN1YnByZW1pc2XgAQA!16s%2Fg%2F11zhfyqlr1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Uruguay 753{' '}
                          </a>
                          <p className="text-sm mb-2">Piso 1</p>

                          <p className="text-md fw-semibold mb-2">Sede Caballito Norte</p>
                          <a
                            className="external"
                            href="https://www.google.com/maps/place/Uruguay+753,+C1015ABO+Cdad.+Aut%C3%B3noma+de+Buenos+Aires/@-34.5999208,-58.3890092,17z/data=!3m1!4b1!4m10!1m2!2m1!1suruguay+753!3m6!1s0x95bccac773a4577f:0x3e7ff471795a796b!8m2!3d-34.5999208!4d-58.3864289!15sCgt1cnVndWF5IDc1M5IBCnN1YnByZW1pc2XgAQA!16s%2Fg%2F11zhfyqlr1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Pujol 675{' '}
                          </a>
                        </div>
                      </div>
                    </div>
                    {/* <div className="col contacto">
                      <p className="headline-lg">Contacto</p>
                      <p className="text-sm mb-0">Teléfono</p>
                      <a href="tel:1160650510">(11) 6065-0510</a>
                      <p className="text-sm mt-2 mb-0">Mail</p>
                      <a href="mailto:cesarangeltorres@buenosaires.gob.ar">cesarangeltorres@buenosaires.gob.ar</a>{' '}
                    </div>
                    <div className="col direcciones">
                      <p className="headline-lg">Direcciones</p>
                      <p className="text-md fw-semibold">Sede San Nicolás</p>
                      <a
                        className="external"
                        href="https://www.google.com/maps/place/Uruguay+753,+C1015ABO+Cdad.+Aut%C3%B3noma+de+Buenos+Aires/@-34.5999208,-58.3890092,17z/data=!3m1!4b1!4m10!1m2!2m1!1suruguay+753!3m6!1s0x95bccac773a4577f:0x3e7ff471795a796b!8m2!3d-34.5999208!4d-58.3864289!15sCgt1cnVndWF5IDc1M5IBCnN1YnByZW1pc2XgAQA!16s%2Fg%2F11zhfyqlr1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Uruguay 753{' '}
                      </a>
                      <p className="text-sm">Piso 1</p>

                      <p className="text-md fw-semibold">Sede Caballito Norte</p>
                      <a
                        className="external"
                        href="https://www.google.com/maps/place/Uruguay+753,+C1015ABO+Cdad.+Aut%C3%B3noma+de+Buenos+Aires/@-34.5999208,-58.3890092,17z/data=!3m1!4b1!4m10!1m2!2m1!1suruguay+753!3m6!1s0x95bccac773a4577f:0x3e7ff471795a796b!8m2!3d-34.5999208!4d-58.3864289!15sCgt1cnVndWF5IDc1M5IBCnN1YnByZW1pc2XgAQA!16s%2Fg%2F11zhfyqlr1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pujol 675{' '}
                      </a>
                    </div> */}
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
    {
      title: 'Predeterminado',
      firstTitle: true,
      content: (
        <>
          <CodeBox codeHTML={BLOQUE_INSTITUCIONAL}>
            <div className="container">
              <ZoomContainer>
                <div className="bloque-institucional">
                  <img
                    src={`${basePath}/images/bloque_institucional/avatar_autoridad.svg`}
                    alt="Avatar de la autoridad"
                    className="bloque-institucional-img"
                  />
                  <div className="bloque-institucional-body">
                    <div className="bloque-institucional-autoridad">
                      <h4>Nombre y apellido</h4>
                      <p className="text-xl">Cargo o rol dentro del organismo</p>
                    </div>
                    <div className="bloque-institucional-contacto">
                      <p className="headline-lg">Contacto</p>
                      <p className="text-md">Teléfono: 4000-0000 (int. 4000)</p>
                      <p className="text-md">Correo electrónico: apellido@buenosaires.gob.ar </p>
                    </div>
                    <div className="bloque-institucional-redes">
                      <p className="headline-lg">Seguinos en redes</p>
                      <div className="iconos-redes">
                        <a href="http://">
                          <i className="o-icon bxl bx-facebook"></i>
                        </a>
                        <a href="http://">
                          <i className="o-icon bxl bx-instagram-alt"></i>
                        </a>
                        <a href="http://">
                          <i className="o-icon bxl bx-twitter-x"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
    {
      title: 'Sin multimedia',
      firstTitle: true,
      content: (
        <>
          <CodeBox codeHTML={BLOQUE_INSTITUCIONAL_SIN_MULTIMEDIA}>
            <div className="container">
              <ZoomContainer>
                <div className="bloque-institucional">
                  <div className="bloque-institucional-body">
                    <div className="bloque-institucional-autoridad">
                      <h4>Nombre y apellido</h4>
                      <p className="text-xl">Cargo o rol dentro del organismo</p>
                    </div>
                    <div className="bloque-institucional-contacto">
                      <p className="headline-lg">Contacto</p>
                      <p className="text-md">Teléfono: 4000-0000 (int. 4000)</p>
                      <p className="text-md">Correo electrónico: apellido@buenosaires.gob.ar </p>
                    </div>
                    <div className="bloque-institucional-redes">
                      <p className="headline-lg">Seguinos en redes</p>
                      <div className="iconos-redes">
                        <a href="#">
                          <i className="o-icon bxl bx-facebook"></i>
                        </a>
                        <a href="#">
                          <i className="o-icon bxl bx-instagram-alt"></i>
                        </a>
                        <a href="#">
                          <i className="o-icon bxl bx-twitter-x"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ZoomContainer>
            </div>
          </CodeBox>
        </>
      ),
    },
  ];

  return (
    <>
      <ComponentHeader
        title="Bloque institucional"
        description={[
          'El bloque institucional contiene información de la persona responsable del Ministerio, Secretaría u organismo. Se emplea en las plantillas de páginas de nivel 1 y 2.',
        ]}
      />
      <Tabs sectionDev={SECTIONS_DEV} />
    </>
  );
};

export default InstitutionalBlockDocs;
