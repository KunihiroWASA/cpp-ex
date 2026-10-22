var e=`#include <iostream>

int sum(int N) {
    int result = 0;
    for (size_t i = 1; i <= N; i++) {
        result += 2 * i;
    }
    return result;
}

int main() {
    int N;
    std::cin >> N;
    std::cout << sum(N) << std::endl;
    return 0;

}`;export{e as default};