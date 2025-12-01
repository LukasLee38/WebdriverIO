const LoginPage = require('../pages/login.page')

describe("정상 로그인 케이스", () => {
    it('유저 이경규 로그인 성공', async () => {


        browser.url("https://service.geto.co.kr/Member/login")

        await LoginPage.login('kklee33','123456789a')
        await LoginPage.checkMessage('이경규')

        // await $('#m_id').setValue("kklee33") // 위의 LoginPage 로 인한 주석 처리

        // await $('#m_pwd').setValue("123456789a") // 위의 LoginPage 로 인한 주석 처리

        // await $('input[type="submit"]').click() // 위의 LoginPage 로 인한 주석 처리

        const cookies = await browser.getCookies(); // 이게 로그인 후 쿠키값 얻어서
        for (const cookie of cookies) {
            
            // 만료 시간 필드를 제거하여 setCookie 오류를 회피합니다.
            delete cookie.expiry;
            delete cookie.expires;

            await browser.setCookies(cookie); //이게 로그인 후 쿠키값 설정유지
        } 


        // await expect($('p strong')).toHaveText('이경규') //로그인 한 유저가 이경규가 맞는지  // 위의 LoginPage 로 인한 주석 처리


    })

})