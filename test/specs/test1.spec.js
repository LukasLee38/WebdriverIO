
describe('검색 동작_검색 결과 없음',function(){

    it('임의 값 검색 시 검색 결과 미노출 페이지',async()=>{
        browser.url('https://service.geto.co.kr/')
        browser.pause(2000)
        await $('[name="query"]').setValue('dcfhdjkfdhsjfkhsfjkhsjkfhsjkfs')

        
        //await $('[class="btn_search"]').click() -> 이거랑 같은게 browser.keys('Enter')
        browser.keys('Enter')

        browser.pause(10000)

    })
})